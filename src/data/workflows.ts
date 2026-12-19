export const workflows = [
  {
    title: "Automated Weekly Project Reporting",
    src: "/weekly_project_report.png",
    width: 2604,
    height: 1238,
    description:
      "A dual-trigger reporting workflow that supports scheduled weekly reports and on-demand requests from a WhatsApp AI assistant. Retrieves project tasks from PostgreSQL, groups progress data by employee and delivers consolidated reports through Gmail.",
    highlights: [
      "Scheduled and agent-triggered execution",
      "PostgreSQL database integration",
      "Custom JavaScript data transformation",
      "Conditional email delivery",
    ],
  },
  {
    title: "Automated Employee Update Monitoring",
    src: "/daily_update_check.png",
    width: 2656,
    height: 1154,
    description:
      "Automatically identifies missing employee progress updates by comparing team membership records against submitted updates. Generates personalised reminders and supports on-demand checks through an AI agent.",
    highlights: [
      "Dynamic date handling",
      "Database record comparison",
      "Conditional notification logic",
      "Dual execution modes",
    ],
  },
  {
    title: "Deadline Monitoring & Notifications",
    src: "/deadline_reminders_db.png",
    width: 2538,
    height: 1224,
    description:
      "Retrieves project tasks, identifies approaching and overdue deadlines, groups notifications by assignee and tracks notification status to prevent duplicate reminders. Supports scheduled notifications and on-demand deadline reporting.",
    highlights: [
      "Rule-based decision logic",
      "Duplicate notification prevention",
      "Consolidated email notifications",
      "AI agent integration",
    ],
  },
];
