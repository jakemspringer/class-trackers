// CSE 236: Analyzing Software Requirements & Developing Solutions (Fall 2026). Item ids are saved progress keys; never rename them.
Trackers.add({
  slug: "cse236",
  code: "CSE 236",
  title: "Analyzing Software Requirements & Developing Solutions",
  term: "Fall 2026",
  lede: "Dr. Ray. Team capstone built over 8 phases. Due 11:59pm on the date shown.",
  groupWord: "Phase",
  types: {
    discussion: "Discussion",
    quiz: "Quiz",
    project: "Project",
    present: "Presentation",
    career: "Career"
  },
  groups: [
    {
      label: "Phase 1",
      topic: "Week 1 · Introductions & Course Review",
      start: "2026-08-24",
      due: "2026-08-30",
      items: [
        {
          id: "p1-disc",
          type: "discussion",
          title: "Phase 1 Discussion Forum",
          pts: 20
        },
        {
          id: "p1-quiz",
          type: "quiz",
          title: "Chapter 1 Quiz",
          pts: 30
        }
      ]
    },
    {
      label: "Phase 2",
      topic: "Weeks 2-3 · Project Overview",
      start: "2026-08-31",
      due: "2026-09-15",
      items: [
        {
          id: "p2-proj",
          type: "project",
          title: "Project Phase 2: Project Overview",
          pts: 50
        },
        {
          id: "p2-quiz",
          type: "quiz",
          title: "Chapter 2 Quiz",
          pts: 30
        }
      ]
    },
    {
      label: "Phase 3",
      topic: "Weeks 4-5 · Requirements Analysis",
      start: "2026-09-16",
      due: "2026-09-27",
      items: [
        {
          id: "p3-proj",
          type: "project",
          title: "Project Phase 3: Requirements Analysis",
          pts: 50
        },
        {
          id: "p3-quiz",
          type: "quiz",
          title: "Chapter 3 Quiz",
          pts: 30
        }
      ]
    },
    {
      label: "Phase 4",
      topic: "Weeks 6-7 · Diagrams & Flowcharts",
      start: "2026-09-28",
      due: "2026-10-13",
      items: [
        {
          id: "p4-proj",
          type: "project",
          title: "Project Phase 4: Diagrams & Flowcharts",
          pts: 50
        },
        {
          id: "p4-quiz",
          type: "quiz",
          title: "Chapter 7 Quiz",
          pts: 30
        }
      ]
    },
    {
      label: "Phase 5",
      topic: "Weeks 8-9 · Systems Design & Implementation",
      start: "2026-10-14",
      due: "2026-10-27",
      items: [
        {
          id: "p5-proj",
          type: "project",
          title: "Project Phase 5: Systems Design & Implementation",
          pts: 50
        },
        {
          id: "p5-quiz",
          type: "quiz",
          title: "Chapters 11 & 12 Quiz",
          pts: 30
        }
      ]
    },
    {
      label: "Phase 6",
      topic: "Weeks 10-11 · Testing",
      start: "2026-10-28",
      due: "2026-11-10",
      items: [
        {
          id: "p6-proj",
          type: "project",
          title: "Project Phase 6: Testing",
          pts: 50
        }
      ]
    },
    {
      label: "Phase 7",
      topic: "Weeks 12-13 · User Guide & Deployment",
      start: "2026-11-09",
      due: "2026-11-24",
      items: [
        {
          id: "p7-proj",
          type: "project",
          title: "Project Phase 7: User Guide & Deployment",
          pts: 50
        },
        {
          id: "p7-quiz",
          type: "quiz",
          title: "Chapter 8 Quiz",
          pts: 30
        },
        {
          id: "p7-withdraw",
          type: "note",
          title: "Last day to withdraw: Mon, Nov 16",
          due: "2026-11-16"
        }
      ]
    },
    {
      label: "Phase 8",
      topic: "Weeks 14-16 · Project Completion",
      start: "2026-11-23",
      due: "2026-12-09",
      items: [
        {
          id: "p8-note",
          type: "note",
          title: "Submit the final project and recorded video presentation to the dropbox"
        },
        {
          id: "p8-final",
          type: "present",
          title: "Final Project Submission & Recorded Video Presentation",
          pts: 200
        }
      ]
    },
    {
      label: "Ongoing",
      topic: "All semester · Participation & Career Prep",
      due: "2026-12-09",
      items: [
        {
          id: "c-note",
          type: "note",
          title: "Minimum of TWO career-related events/trainings before semester end"
        },
        {
          id: "c1",
          type: "career",
          title: "Career event / training #1",
          pts: 50
        },
        {
          id: "c2",
          type: "career",
          title: "Career event / training #2",
          pts: 50
        }
      ]
    }
  ]
});
