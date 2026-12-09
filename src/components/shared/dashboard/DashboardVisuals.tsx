"use client";

import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, CalendarDays, CheckCircle2, Search } from "lucide-react";
import { cn } from "@/lib/utils";

export function HeroWelcomeBanner({
  greeting,
  subtitle,
  meta,
  action,
}: {
  greeting: string;
  subtitle: string;
  meta?: string;
  action?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-r from-[#0F2342] to-[#163560] px-6 py-5 text-white shadow-[0_8px_24px_rgba(15,35,66,0.12)] sm:px-7">
      <div className="pointer-events-none absolute -right-10 -top-24 h-64 w-64 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute right-12 -top-20 h-52 w-52 rounded-full border border-cyan-300/10" />
      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xl font-semibold tracking-tight sm:text-[22px]">{greeting}</p>
          <p className="mt-1 text-xs text-slate-300 sm:text-sm">{subtitle}</p>
        </div>
        {(meta || action) && (
          <div className="flex items-center gap-4">
            {meta && <p className="hidden text-right text-xs leading-5 text-slate-300 sm:block">{meta}</p>}
            {action && <button className="inline-flex items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-[#1D63ED] shadow-sm transition hover:bg-blue-50"><CalendarDays className="size-3.5" />{action}<ArrowUpRight className="size-3.5" /></button>}
          </div>
        )}
      </div>
    </section>
  );
}

export function Sparkline({ values, color = "#1D63ED" }: { values: number[]; color?: string }) {
  const max = Math.max(...values); const min = Math.min(...values); const range = max - min || 1;
  const points = values.map((value, index) => `${(index / (values.length - 1)) * 100},${30 - ((value - min) / range) * 24}`).join(" ");
  return <svg viewBox="0 0 100 34" className="h-10 w-20 overflow-visible" aria-hidden="true"><polyline points={points} fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function SparklineStatCard({ title, value, hint, icon: Icon, tone = "blue", trend }: { title: string; value: string; hint: string; icon: LucideIcon; tone?: "blue" | "cyan" | "orange" | "green"; trend?: number[] }) {
  const toneClasses = { blue: "bg-blue-50 text-[#1D63ED]", cyan: "bg-cyan-50 text-cyan-600", orange: "bg-orange-50 text-orange-500", green: "bg-emerald-50 text-emerald-600" };
  const line = tone === "cyan" ? "#06B6D4" : tone === "orange" ? "#F59E0B" : tone === "green" ? "#10B981" : "#1D63ED";
  return <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.03)]"><div className="flex items-start justify-between"><div className={cn("grid size-8 place-items-center rounded-lg", toneClasses[tone])}><Icon className="size-4" /></div>{trend && <Sparkline values={trend} color={line} />}</div><p className="mt-3 text-[13px] text-slate-500">{title}</p><p className="mt-1 text-[25px] font-semibold leading-none tracking-tight text-[#152743] tabular-nums">{value}</p><p className={cn("mt-2 text-[11px]", tone === "orange" ? "text-orange-500" : "text-emerald-600")}>{hint}</p></article>;
}

export function DonutProgressCard({ value, label = "Attendance", detail = "170 Present", accent = "#1D63ED" }: { value: number; label?: string; detail?: string; accent?: string }) {
  const radius = 37; const circumference = 2 * Math.PI * radius; const dash = circumference * value / 100;
  return <div className="flex items-center gap-4"><div className="relative size-[92px] shrink-0"><svg viewBox="0 0 92 92" className="size-full -rotate-90"><circle cx="46" cy="46" r={radius} fill="none" stroke="#E8EEF7" strokeWidth="7" /><circle cx="46" cy="46" r={radius} fill="none" stroke={accent} strokeWidth="7" strokeLinecap="round" strokeDasharray={`${dash} ${circumference - dash}`} /></svg><div className="absolute inset-0 grid place-items-center text-center"><span className="text-lg font-semibold tabular-nums text-[#152743]">{value}%</span></div></div><div className="space-y-2 text-xs"><div><p className="text-slate-400">{label}</p><p className="font-semibold text-[#152743]">{detail}</p></div><div><p className="text-slate-400">Absent Students</p><p className="font-semibold text-orange-500">14</p></div></div></div>;
}

export function MiniBarChart({ values, labels, color = "#1D63ED" }: { values: number[]; labels: string[]; color?: string }) {
  const max = Math.max(...values); return <div className="flex h-28 items-end justify-between gap-2 pt-3">{values.map((value, index) => <div key={labels[index]} className="flex h-full flex-1 flex-col items-center justify-end gap-2"><div className="w-full max-w-5 rounded-t-md transition-all hover:opacity-80" style={{ height: `${Math.max(12, (value / max) * 82)}%`, backgroundColor: index === values.length - 1 ? color : `${color}22` }} title={`${labels[index]} ${value}`} /><span className="text-[9px] text-slate-400">{labels[index]}</span></div>)}</div>;
}

export function SectionCard({ title, action, children, className }: { title: string; action?: string; children: React.ReactNode; className?: string }) {
  return <section className={cn("rounded-2xl border border-slate-200 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.03)]", className)}><div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><h2 className="text-[14px] font-semibold text-[#152743]">{title}</h2>{action && <button className="text-[11px] font-medium text-[#1D63ED]">{action} <ArrowUpRight className="ml-0.5 inline size-3" /></button>}</div><div className="p-5">{children}</div></section>;
}

export function SearchPill({ placeholder = "Search students, courses..." }: { placeholder?: string }) {
  return <div className="flex h-9 w-full max-w-[260px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-400"><Search className="size-3.5" /><span className="flex-1 truncate">{placeholder}</span><kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[9px] text-slate-400">⌘ K</kbd></div>;
}

export function CheckRow({ label, meta, status }: { label: string; meta?: string; status?: string }) {
  return <div className="flex items-center gap-3 border-b border-slate-100 py-3 last:border-0"><div className="grid size-7 place-items-center rounded-lg bg-blue-50 text-[#1D63ED]"><CheckCircle2 className="size-3.5" /></div><div className="min-w-0 flex-1"><p className="truncate text-xs font-medium text-[#203452]">{label}</p>{meta && <p className="mt-0.5 truncate text-[10px] text-slate-400">{meta}</p>}</div>{status && <span className="rounded-full bg-blue-50 px-2 py-1 text-[10px] font-medium text-[#1D63ED]">{status}</span>}</div>;
}
