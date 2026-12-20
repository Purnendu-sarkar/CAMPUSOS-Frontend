const prefix = "/clubs/my";

export const clubAdminRoutes = [
  {
    title: "Workspace",
    items: [
      { title: "Overview", url: prefix },
      { title: "Club Management", url: prefix },
    ],
  },
  {
    title: "Operations",
    items: [
      { title: "Members", url: prefix },
      { title: "Events & RSVPs", url: prefix },
      { title: "Announcements", url: prefix },
    ],
  },
];
