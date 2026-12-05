// CIS 221: Generating Reports for Decision Making (Fall 2026). Item ids are saved progress keys; never rename them.
Trackers.add({
  slug: "cis221",
  code: "CIS 221",
  title: "Generating Reports for Decision Making",
  term: "Fall 2026",
  lede: "Prof. Yaeger. Everything is due 11:59pm Tuesday.",
  types: {
    quiz: "Quiz",
    discussion: "Discussion",
    setup: "Setup",
    lab: "Lab",
    exam: "Exam",
    project: "Project"
  },
  groups: [
    {
      label: "Week 1",
      topic: "Course Review",
      due: "2026-09-01",
      items: [
        {
          id: "w1-quiz",
          type: "quiz",
          title: "Syllabus Quiz"
        },
        {
          id: "w1-intro",
          type: "discussion",
          title: "Introduction Post"
        },
        {
          id: "w1-software",
          type: "setup",
          title: "Software Access & Review (Appendices)"
        }
      ]
    },
    {
      label: "Week 2",
      topic: "Ch 1: Specify the Question",
      due: "2026-09-08",
      items: [
        {
          id: "w2-lab",
          type: "lab",
          title: "Chapter 1 Lab",
          pts: 50
        }
      ]
    },
    {
      label: "Week 3",
      topic: "Ch 2: Obtain the Data",
      due: "2026-09-15",
      items: [
        {
          id: "w3-lab",
          type: "lab",
          title: "Chapter 2 Lab",
          pts: 50
        },
        {
          id: "w3-note",
          type: "note",
          title: "“Never Attends” reported this week: make sure Week 1 is done"
        }
      ]
    },
    {
      label: "Week 4",
      topic: "Ch 3: Analyze: Basic Statistics & Tools",
      due: "2026-09-22",
      items: [
        {
          id: "w4-lab",
          type: "lab",
          title: "Chapter 3 Lab",
          pts: 50
        }
      ]
    },
    {
      label: "Week 5",
      topic: "Ch 4: Analyze: Exploratory Analytics",
      due: "2026-09-29",
      items: [
        {
          id: "w5-lab",
          type: "lab",
          title: "Chapter 4 Lab",
          pts: 50
        },
        {
          id: "w5-note",
          type: "note",
          title: "Early Alerts reported this week"
        }
      ]
    },
    {
      label: "Week 6",
      topic: "Ch 5: Analyze: Confirmatory Analytics",
      due: "2026-10-06",
      items: [
        {
          id: "w6-lab",
          type: "lab",
          title: "Chapter 5 Lab",
          pts: 50
        }
      ]
    },
    {
      label: "Week 7",
      topic: "Ch 6: Report Results: Data Visualization",
      due: "2026-10-13",
      items: [
        {
          id: "w7-lab",
          type: "lab",
          title: "Chapter 6 Lab",
          pts: 50
        }
      ]
    },
    {
      label: "Week 8",
      topic: "Midterm Exam (covers Ch 1-6)",
      due: "2026-10-27",
      items: [
        {
          id: "w8-exam",
          type: "exam",
          title: "Midterm Exam (Ch 1-6)",
          pts: 100
        },
        {
          id: "w8-note",
          type: "note",
          title: "Midterm grades reported this week"
        }
      ]
    },
    {
      label: "Week 9",
      topic: "Ch 7: Marketing Analytics",
      due: "2026-11-03",
      items: [
        {
          id: "w9-lab",
          type: "lab",
          title: "Chapter 7 Lab",
          pts: 50
        }
      ]
    },
    {
      label: "Week 10",
      topic: "Ch 8: Accounting Analytics",
      due: "2026-11-10",
      items: [
        {
          id: "w10-lab",
          type: "lab",
          title: "Chapter 8 Lab",
          pts: 50
        }
      ]
    },
    {
      label: "Week 11",
      topic: "Ch 9: Financial Analytics",
      due: "2026-11-17",
      items: [
        {
          id: "w11-lab",
          type: "lab",
          title: "Chapter 9 Lab",
          pts: 50
        },
        {
          id: "w11-note",
          type: "note",
          title: "Last day to withdraw: Mon, Nov 16"
        }
      ]
    },
    {
      label: "Week 12",
      topic: "Ch 10: Operations Analytics",
      due: "2026-11-24",
      items: [
        {
          id: "w12-lab",
          type: "lab",
          title: "Chapter 10 Lab",
          pts: 50
        }
      ]
    },
    {
      label: "Week 13",
      topic: "Ch 11: Advanced Business Analytics",
      due: "2026-12-01",
      items: [
        {
          id: "w13-lab",
          type: "lab",
          title: "Chapter 11 Lab",
          pts: 50
        }
      ]
    },
    {
      label: "Week 14",
      topic: "Using the SOAR to Put It All Together",
      due: "2026-12-08",
      items: [
        {
          id: "w14-proj",
          type: "project",
          title: "Final Project",
          pts: 50
        }
      ]
    },
    {
      label: "Weeks 15-16",
      topic: "Final Exam",
      due: "2026-12-15",
      items: [
        {
          id: "w16-exam",
          type: "exam",
          title: "Final Exam",
          pts: 100
        }
      ]
    }
  ]
});
