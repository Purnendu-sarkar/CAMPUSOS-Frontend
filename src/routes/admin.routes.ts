const prefix = "/admin";

export const adminRoutes = [
  {
    title: "Overview",
    items: [{ title: "Dashboard", url: prefix }],
  },
  {
    title: "User & Onboarding",
    items: [
      { title: "Users & Staff", url: `${prefix}/users` },
      { title: "Alumni Approvals", url: `${prefix}/alumni-approvals` },
    ],
  },
  {
    title: "Platform Operations",
    items: [
      { title: "Academics & Clubs", url: `${prefix}/academics` },
      { title: "Jobs & Events", url: `${prefix}/jobs-events` },
      { title: "Issues & Audit Logs", url: `${prefix}/issues` },
      { title: "System Settings", url: `${prefix}/settings` },
    ],
  },
  {
    title: "Account",
    items: [{ title: "Change Password", url: "/change-password" }],
  },
];
