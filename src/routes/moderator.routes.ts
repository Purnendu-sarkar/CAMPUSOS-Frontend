const prefix = "/moderator";

export const moderatorRoutes = [
  {
    title: "Workspace",
    items: [{ title: "Overview", url: prefix }],
  },
  {
    title: "Campus Moderation",
    items: [
      { title: "Alumni Approvals", url: `${prefix}/alumni-approvals` },
      { title: "Alumni Verification", url: `${prefix}/alumni-verification` },
      { title: "Issue Reports", url: `${prefix}/issues` },
      { title: "Content Audit", url: `${prefix}/content` },
      { title: "Job Reviews", url: `${prefix}/job-reviews` },
    ],
  },
];
