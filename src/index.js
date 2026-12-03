// trackers.jakemspringer.com
// Static trackers in public/, plus a tiny progress API backed by KV.
// Every request must carry a valid Cloudflare Access token: Access does the
// login at the edge, and this check stops anything that reaches the Worker
// another way.

const KEY_RE = /^[a-z0-9-]{1,64}-progress$/;
const MAX_VALUE = 64 * 1024;

export default {
  async fetch(request, env) {
    if (!(await hasValidAccessToken(request, env))) {
      return new Response("Forbidden", { status: 403 });
    }

    const url = new URL(request.url);

    if (url.pathname === "/api/state" && request.method === "GET") {
      return json(await readAll(env));
    }

    const m = url.pathname.match(/^\/api\/state\/([^/]+)$/);
    if (m) {
      const key = decodeURIComponent(m[1]);
      if (!KEY_RE.test(key)) return json({ error: "bad key" }, 400);
      if (request.method !== "PUT") return json({ error: "method not allowed" }, 405);
      return putOne(env, key, request);
    }

    if (url.pathname.startsWith("/api/")) return json({ error: "not found" }, 404);
    return env.ASSETS.fetch(request);
  },
};

async function readAll(env) {
  const out = {};
  const list = await env.STATE.list({ prefix: "p:" });
  await Promise.all(
    list.keys.map(async ({ name }) => {
      const rec = await env.STATE.get(name, "json");
      if (rec) out[name.slice(2)] = rec;
    })
  );
  return out;
}

async function putOne(env, key, request) {
  let body;
  try { body = await request.json(); } catch { return json({ error: "bad json" }, 400); }
  const { value, updated } = body || {};
  if (typeof value !== "string" || value.length > MAX_VALUE) return json({ error: "bad value" }, 400);
  if (!Number.isFinite(updated)) return json({ error: "bad updated" }, 400);
  try { JSON.parse(value); } catch { return json({ error: "value must be JSON" }, 400); }

  const kvKey = "p:" + key;
  const current = await env.STATE.get(kvKey, "json");
  if (current && current.updated > updated) return json(current, 409); // newer copy already saved
  const rec = { value, updated };
  await env.STATE.put(kvKey, JSON.stringify(rec));
  return json(rec);
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}

// ---- Cloudflare Access JWT check ----
let jwksCache = { keys: null, at: 0 };

async function getKeys(teamDomain) {
  if (jwksCache.keys && Date.now() - jwksCache.at < 3600_000) return jwksCache.keys;
  const res = await fetch(`https://${teamDomain}/cdn-cgi/access/certs`);
  const { keys } = await res.json();
  jwksCache = { keys, at: Date.now() };
  return keys;
}

function b64urlToBytes(s) {
  s = s.replace(/-/g, "+").replace(/_/g, "/");
  while (s.length % 4) s += "=";
  return Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
}

async function hasValidAccessToken(request, env) {
  const token = request.headers.get("Cf-Access-Jwt-Assertion");
  if (!token || !env.ACCESS_TEAM_DOMAIN || !env.ACCESS_AUD) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  try {
    const header = JSON.parse(new TextDecoder().decode(b64urlToBytes(parts[0])));
    const payload = JSON.parse(new TextDecoder().decode(b64urlToBytes(parts[1])));
    const jwk = (await getKeys(env.ACCESS_TEAM_DOMAIN)).find((k) => k.kid === header.kid);
    if (!jwk || header.alg !== "RS256") return false;
    const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    const ok = await crypto.subtle.verify(
      "RSASSA-PKCS1-v1_5", key, b64urlToBytes(parts[2]),
      new TextEncoder().encode(parts[0] + "." + parts[1])
    );
    if (!ok) return false;
    const aud = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
    const now = Math.floor(Date.now() / 1000);
    return aud.includes(env.ACCESS_AUD) && payload.exp > now && payload.iss === `https://${env.ACCESS_TEAM_DOMAIN}`;
  } catch {
    return false;
  }
}
