"use client";

import {
  Activity,
  Award,
  BarChart3,
  BookOpen,
  BriefcaseBusiness,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  HeartHandshake,
  Plus,
  Search,
  UserRound,
  Users,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  CheckRow,
  DataTable,
  DetailDrawer,
  DonutProgressCard,
  FilterBar,
  HeroWelcomeBanner,
  MiniBarChart,
  SectionCard,
  SparklineStatCard,
  StatusBadge,
} from "@/components/shared/dashboard";
import { Button } from "@/components/ui/button";
import {
  demoAlumni,
  demoAnnouncements,
  demoCourses,
  demoEvents,
  demoIssues,
  demoJobs,
  demoMarketplace,
  demoMentors,
  demoUsers,
} from "@/data/campusos-demo.data";
import type { UserRole } from "@/types";

type Row = Record<string, unknown>;
const roleLabel: Record<UserRole, string> = {
  STUDENT: "Student",
  TEACHER: "Faculty",
  ALUMNI: "Alumni",
  MODERATOR: "Moderator",
  ADMIN: "Admin",
};

export default function CampusOSWorkspace({
  workspaceRole,
  section = "overview",
}: {
  workspaceRole: UserRole;
  section?: string;
}) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Row | null>(null);
  const [toast, setToast] = useState("");
  const data = useMemo<Row[]>(() => {
    if (["jobs", "job-reviews", "jobs-events"].includes(section))
      return demoJobs as Row[];
    if (section === "mentorship") return demoMentors as Row[];
    if (["clubs-events", "events"].includes(section))
      return demoEvents as Row[];
    if (["issues"].includes(section)) return demoIssues as Row[];
    if (section === "users") return demoUsers as Row[];
    if (section === "announcements") return demoAnnouncements as Row[];
    if (["marketplace", "content"].includes(section))
      return demoMarketplace as Row[];
    if (["alumni-verification", "network"].includes(section))
      return demoAlumni as Row[];
    return demoCourses as Row[];
  }, [section]);
  const filtered = data.filter(
    (row) =>
      !query ||
      Object.values(row).join(" ").toLowerCase().includes(query.toLowerCase()),
  );
  if (section === "overview")
    return (
      <DashboardOverview
        workspaceRole={workspaceRole}
        onAction={() => setToast("Your action is ready to review")}
      />
    );
  const title = section
    .replaceAll("-", " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
  const columns = [
    { key: "name", header: "Name" },
    { key: "title", header: "Title" },
    { key: "company", header: "Organization" },
    {
      key: "status",
      header: "Status",
      render: (r: Row) => <StatusBadge status={String(r.status ?? "ACTIVE")} />,
    },
  ].filter((c) => data.some((r) => c.key in r));
  return (
    <main className="min-h-full bg-[#F6F8FB] p-4 sm:p-7">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#1D63ED]">
              {roleLabel[workspaceRole]} workspace
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#152743]">
              {title}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage your campus data with fast, focused actions.
            </p>
          </div>
          <Button>
            <Plus className="mr-2 size-4" />
            Create new
          </Button>
        </div>
        <FilterBar
          search={query}
          onSearch={setQuery}
          filters={[]}
          onReset={() => setQuery("")}
        />
        <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_280px]">
          <DataTable
            columns={columns as never}
            data={filtered}
            onRowClick={setSelected}
          />
          <SectionCard title="Quick actions">
            <div className="space-y-2">
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => setToast("New item flow opened")}
              >
                <Plus className="mr-2 size-4" />
                Create new
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => setToast("Filters applied")}
              >
                <Search className="mr-2 size-4" />
                Review queue
              </Button>
            </div>
          </SectionCard>
        </div>
      </div>
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl border border-emerald-100 bg-white px-4 py-3 text-sm shadow-lg">
          <CheckCircle2 className="mr-2 inline size-4 text-emerald-600" />
          {toast}
        </div>
      )}
      <DetailDrawer
        open={Boolean(selected)}
        title={String(selected?.title ?? selected?.name ?? "Record details")}
        onClose={() => setSelected(null)}
      >
        {selected &&
          Object.entries(selected).map(([key, value]) => (
            <div key={key} className="border-b border-slate-100 py-3">
              <p className="text-[10px] uppercase tracking-wide text-slate-400">
                {key}
              </p>
              <p className="mt-1 text-sm text-[#203452]">
                {Array.isArray(value) ? value.join(" · ") : String(value)}
              </p>
            </div>
          ))}
      </DetailDrawer>
    </main>
  );
}

function DashboardOverview({
  workspaceRole,
  onAction,
}: {
  workspaceRole: UserRole;
  onAction: () => void;
}) {
  const teacher = workspaceRole === "TEACHER";
  const alumni = workspaceRole === "ALUMNI";
  const stats = teacher
    ? [
        ["Total Students", "184", "4 courses"],
        ["Active Courses", "04", "3 classes scheduled today"],
        ["Pending Assignments", "03", "31 submissions to review"],
        ["Average Performance", "84.6%", "+3.2 pts from last month"],
      ]
    : alumni
      ? [
          ["Years Since Graduation", "8 years", "Class of 2018"],
          ["Network Connections", "428", "+18 this month"],
          ["Mentorship Sessions", "24", "2 upcoming"],
          ["Career Opportunities", "36", "12 new matches"],
        ]
      : [
          ["Enrolled Courses", "06", "2 new this term"],
          ["Upcoming Assignments", "04", "1 due tomorrow"],
          ["Attendance", "92%", "+4% this month"],
          ["Career Progress", "78%", "+12% growth"],
        ];
  const icons = teacher
    ? [Users, BookOpen, ClipboardCheck, BarChart3]
    : alumni
      ? [GraduationCap, UserRound, HeartHandshake, BriefcaseBusiness]
      : [BookOpen, ClipboardCheck, Activity, Award];
  return (
    <main className="min-h-full bg-[#F6F8FB] p-4 sm:p-7">
      <div className="mx-auto max-w-[1400px] space-y-4">
        <HeroWelcomeBanner
          greeting={
            teacher
              ? "Good Morning, Professor"
              : alumni
                ? "Welcome Back, Alex"
                : "Good Morning, Purnendu"
          }
          subtitle={
            alumni
              ? "Stay connected with your university community."
              : teacher
                ? "Manage your classes and student activities."
                : "Stay on top of your classes, career, and campus life."
          }
          meta={
            teacher
              ? "FRIDAY, DECEMBER 4, 2026\nNext class: CS 301 · 10:00 AM · B-204"
              : undefined
          }
          action={alumni ? "Complete your profile · 86%" : "View schedule"}
        />
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((s, i) => (
            <SparklineStatCard
              key={s[0]}
              title={s[0]}
              value={s[1]}
              hint={s[2]}
              icon={icons[i]}
              tone={
                i === 1
                  ? "cyan"
                  : i === 2
                    ? "orange"
                    : i === 3
                      ? "green"
                      : "blue"
              }
              trend={[22, 28, 26, 34, 39, 44, 52].map((v) => v + i * 4)}
            />
          ))}
        </div>
        <div className="grid gap-4 xl:grid-cols-[1.55fr_0.85fr]">
          <div className="space-y-4">
            <SectionCard
              title={alumni ? "Alumni Profile" : "My Courses"}
              action="View all"
            >
              <div className="space-y-1">
                {demoCourses.map((course) => (
                  <div
                    key={course.id}
                    className="flex items-center gap-3 border-b border-slate-100 py-3 last:border-0"
                  >
                    <div className="grid size-8 place-items-center rounded-lg bg-blue-50 text-[#1D63ED]">
                      <BookOpen className="size-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#203452]">
                        {course.name}
                      </p>
                      <p className="text-[10px] text-slate-400">
                        {course.code} · {course.teacher}
                      </p>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-[#1D63ED]"
                          style={{ width: `${course.attendance}%` }}
                        />
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold tabular-nums text-[#1D63ED]">
                      {course.attendance}%
                    </span>
                  </div>
                ))}
              </div>
            </SectionCard>
            <div className="grid gap-4 md:grid-cols-2">
              <SectionCard
                title={
                  alumni
                    ? "Mentorship Hub"
                    : teacher
                      ? "Assignments"
                      : "Assignments"
                }
                action="View all"
              >
                <CheckRow
                  label={
                    teacher
                      ? "Binary Search Tree Implementation"
                      : "Database Normalization Report"
                  }
                  meta="Due tomorrow · Data Structures & Algorithms"
                  status={teacher ? "18 to review" : "Due tomorrow"}
                />
                <CheckRow
                  label={
                    teacher
                      ? "Database Normalization Report"
                      : "Sprint Planning Document"
                  }
                  meta="Oct 5 · 11:59 PM"
                  status={teacher ? "13 to review" : "In progress"}
                />
                <CheckRow
                  label={alumni ? "Student requests" : "Build a REST API"}
                  meta={
                    alumni
                      ? "4 new requests need your review"
                      : "Software Engineering"
                  }
                  status={alumni ? "4 new" : "Reviewed"}
                />
              </SectionCard>
              <SectionCard
                title={alumni ? "Jobs & Opportunities" : "Career growth"}
                action="Explore"
              >
                {alumni ? (
                  <>
                    <CheckRow
                      label="Recommended Jobs"
                      meta="12 roles matched to your profile"
                      status="12"
                    />
                    <CheckRow
                      label="Internships"
                      meta="8 opportunities from alumni companies"
                    />
                    <CheckRow
                      label="Career Events"
                      meta="Product leadership panel · Oct 16"
                    />
                  </>
                ) : (
                  <>
                    <p className="text-2xl font-semibold tabular-nums text-[#152743]">
                      78<span className="text-sm text-slate-400">/100</span>
                    </p>
                    <p className="text-xs text-slate-400">Career readiness</p>
                    <div className="mt-3 h-2 rounded-full bg-slate-100">
                      <div className="h-full w-[78%] rounded-full bg-[#1D63ED]" />
                    </div>
                    <button
                      type="button"
                      onClick={onAction}
                      className="mt-3 text-xs font-medium text-[#1D63ED]"
                    >
                      Open AI career assistant →
                    </button>
                  </>
                )}
              </SectionCard>
            </div>
          </div>
          <div className="space-y-4">
            <SectionCard
              title={
                teacher
                  ? "Today's Attendance"
                  : alumni
                    ? "Alumni Community"
                    : "Attendance Analytics"
              }
              action="View details"
            >
              <DonutProgressCard
                value={teacher ? 92.4 : 92}
                label={alumni ? "Connections" : "Present Students"}
                detail={
                  alumni
                    ? "428 Connections"
                    : teacher
                      ? "170 Present"
                      : "92% overall attendance"
                }
                accent={alumni ? "#06B6D4" : "#1D63ED"}
              />
            </SectionCard>
            <SectionCard
              title={
                teacher
                  ? "Student Analytics"
                  : alumni
                    ? "Career Growth Chart"
                    : "Recent Activity"
              }
              action="Last 6 months"
            >
              {teacher || alumni ? (
                <MiniBarChart
                  values={
                    teacher
                      ? [62, 70, 64, 78, 74, 86, 92]
                      : [32, 48, 44, 62, 70, 78, 86]
                  }
                  labels={["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"]}
                  color={alumni ? "#06B6D4" : "#1D63ED"}
                />
              ) : (
                <>
                  <CheckRow
                    label="Assignment submission received"
                    meta="Database Systems · 2 hours ago"
                  />
                  <CheckRow
                    label="New mentor match available"
                    meta="Career services · Yesterday"
                  />
                  <CheckRow
                    label="Campus Tech Summit 2026"
                    meta="Event reminder · Dec 12"
                  />
                </>
              )}
            </SectionCard>
            {teacher && (
              <SectionCard title="Communication" action="Open inbox">
                <CheckRow
                  label="Midterm assessment schedule"
                  meta="Announcement draft · All 4 courses"
                  status="Draft"
                />
                <CheckRow
                  label="Maya Patel"
                  meta="Shared the revised project proposal"
                />
              </SectionCard>
            )}
            {alumni && (
              <SectionCard title="Community" action="View all">
                <div className="flex gap-1 rounded-lg bg-slate-50 p-1 text-[10px]">
                  <span className="flex-1 rounded-md bg-white px-2 py-2 text-center font-medium text-[#1D63ED] shadow-sm">
                    Posts · 24
                  </span>
                  <span className="flex-1 px-2 py-2 text-center text-slate-500">
                    Discussions · 8
                  </span>
                  <span className="flex-1 px-2 py-2 text-center text-slate-500">
                    Announcements · 3
                  </span>
                </div>
              </SectionCard>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
