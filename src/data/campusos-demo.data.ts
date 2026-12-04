export type DemoStatus = "ACTIVE" | "APPROVED" | "PENDING" | "PENDING_APPROVAL" | "REJECTED" | "IN_PROGRESS" | "RESOLVED" | "OPEN" | "CLOSED" | "HIGH" | "MEDIUM" | "LOW";
export const demoCourses = [
  { id: "cse-312", code: "CSE 312", name: "Software Engineering", teacher: "Dr. Farhana Rahman", attendance: 92, next: "Today · 10:30 AM", room: "Lab 4" },
  { id: "cse-326", code: "CSE 326", name: "Database Systems", teacher: "Prof. Rezaul Karim", attendance: 86, next: "Sun · 1:00 PM", room: "Room 302" },
  { id: "eee-214", code: "EEE 214", name: "Digital Signal Processing", teacher: "Dr. Mahmud Hasan", attendance: 78, next: "Mon · 9:00 AM", room: "Room 208" },
  { id: "bus-201", code: "BBA 201", name: "Organizational Behavior", teacher: "Nusrat Jahan", attendance: 95, next: "Tue · 11:30 AM", room: "Room 115" },
];
export const demoJobs = [
  { id: "job-1", title: "Frontend Engineer Intern", company: "bKash Limited", location: "Dhaka · Hybrid", type: "Internship", category: "Engineering", status: "OPEN" as DemoStatus, deadline: "Dec 18, 2026", tags: ["React", "TypeScript", "Next.js"] },
  { id: "job-2", title: "Junior Data Analyst", company: "Grameenphone", location: "Dhaka", type: "Full-time", category: "Data", status: "OPEN" as DemoStatus, deadline: "Dec 22, 2026", tags: ["SQL", "Python", "Power BI"] },
  { id: "job-3", title: "Product Design Trainee", company: "Pathao", location: "Dhaka · On-site", type: "Internship", category: "Design", status: "OPEN" as DemoStatus, deadline: "Jan 03, 2027", tags: ["Figma", "Research", "Prototyping"] },
  { id: "job-4", title: "Software Engineer I", company: "Tiger New Energy", location: "Remote", type: "Full-time", category: "Engineering", status: "PENDING" as DemoStatus, deadline: "Jan 11, 2027", tags: ["Node.js", "Postgres", "AWS"] },
];
export const demoMentors = [
  { id: "m-1", name: "Sadia Karim", role: "Senior Product Designer", company: "Microsoft", department: "CSE", skills: "Product strategy · UX research", availability: "2 slots this month" },
  { id: "m-2", name: "Tanvir Ahmed", role: "Engineering Manager", company: "ShopUp", department: "CSE", skills: "System design · Leadership", availability: "1 slot this month" },
  { id: "m-3", name: "Mehedi Hasan", role: "Strategy Consultant", company: "Deloitte", department: "BBA", skills: "Case interviews · Analytics", availability: "3 slots this month" },
];
export const demoEvents = [
  { id: "e-1", title: "Campus Tech Summit 2026", organizer: "CSE Society", date: "Dec 12, 2026", venue: "Auditorium 1", category: "Conference", rsvps: 248, capacity: 400, status: "ACTIVE" as DemoStatus },
  { id: "e-2", title: "Winter Career Fair", organizer: "Career Services", date: "Dec 19, 2026", venue: "Central Field", category: "Career", rsvps: 612, capacity: 1000, status: "ACTIVE" as DemoStatus },
  { id: "e-3", title: "Design Systems Workshop", organizer: "Design Club", date: "Dec 27, 2026", venue: "Innovation Lab", category: "Workshop", rsvps: 72, capacity: 80, status: "PENDING" as DemoStatus },
];
export const demoIssues = [
  { id: "ISS-1042", title: "Wi-Fi outage in North Hall", category: "IT & Network", location: "North Hall, 3rd floor", priority: "HIGH" as DemoStatus, status: "IN_PROGRESS" as DemoStatus, reporter: "Afsana Noor", updated: "12 min ago" },
  { id: "ISS-1038", title: "Broken projector in Room 302", category: "Facilities", location: "Academic Building B", priority: "MEDIUM" as DemoStatus, status: "OPEN" as DemoStatus, reporter: "Rafi Islam", updated: "1 hour ago" },
  { id: "ISS-1031", title: "Water dispenser maintenance", category: "Facilities", location: "Library lobby", priority: "LOW" as DemoStatus, status: "RESOLVED" as DemoStatus, reporter: "Maliha Kabir", updated: "Yesterday" },
];
export const demoUsers = [
  { id: "U-1001", name: "Nafis Ahmed", email: "nafis@campus.edu.bd", role: "STUDENT", department: "CSE", status: "ACTIVE" as DemoStatus },
  { id: "U-1002", name: "Dr. Farhana Rahman", email: "farhana@campus.edu.bd", role: "TEACHER", department: "CSE", status: "ACTIVE" as DemoStatus },
  { id: "U-1003", name: "Sadia Karim", email: "sadia.karim@alumni.com", role: "ALUMNI", department: "CSE", status: "PENDING_APPROVAL" as DemoStatus },
  { id: "U-1004", name: "Mahin Chowdhury", email: "mahin@campus.edu.bd", role: "CLUB_ADMIN", department: "Student Affairs", status: "ACTIVE" as DemoStatus },
];
export const demoAnnouncements = [
  { id: "a-1", title: "Final project presentation slots", audience: "CSE 312", author: "Dr. Farhana Rahman", date: "Dec 04, 2026", status: "ACTIVE" as DemoStatus },
  { id: "a-2", title: "Library extended hours during finals", audience: "All students", author: "University Admin", date: "Dec 02, 2026", status: "ACTIVE" as DemoStatus },
];
export const demoMarketplace = [
  { id: "p-1", title: "TI-84 Plus Calculator", seller: "Ratul S.", price: "৳2,800", category: "Electronics", condition: "Like new", status: "APPROVED" as DemoStatus },
  { id: "p-2", title: "Database System Concepts · 7th ed.", seller: "Nabila H.", price: "৳650", category: "Books", condition: "Good", status: "APPROVED" as DemoStatus },
  { id: "p-3", title: "IKEA desk lamp", seller: "Shafin K.", price: "৳1,200", category: "Hostel", condition: "Good", status: "PENDING" as DemoStatus },
];
export const demoAlumni = [
  { id: "al-1", name: "Sadia Karim", batch: "2018", company: "Microsoft", industry: "Technology", status: "APPROVED" as DemoStatus },
  { id: "al-2", name: "Arif Hossain", batch: "2016", company: "Amazon", industry: "Technology", status: "APPROVED" as DemoStatus },
  { id: "al-3", name: "Nusrat Jahan", batch: "2020", company: "Unilever", industry: "FMCG", status: "PENDING_APPROVAL" as DemoStatus },
];
