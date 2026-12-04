import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function StatCard({ title, value, change, icon: Icon, description }: { title: string; value: string | number; change?: number; icon?: LucideIcon; description?: string }) {
  return <Card className="border-border/70 shadow-none"><CardContent className="p-5"><div className="flex items-start justify-between"><p className="text-sm text-muted-foreground">{title}</p>{Icon && <div className="rounded-md border bg-muted/50 p-2 text-muted-foreground"><Icon className="size-4" /></div>}</div><div className="mt-4 flex items-baseline gap-2"><p className="text-2xl font-semibold tabular-nums tracking-tight">{value}</p>{change !== undefined && <span className={change >= 0 ? "flex items-center text-xs font-medium text-emerald-600" : "flex items-center text-xs font-medium text-rose-600"}>{change >= 0 ? <ArrowUpRight className="size-3" /> : <ArrowDownRight className="size-3" />}{Math.abs(change)}%</span>}</div>{description && <p className="mt-1 text-xs text-muted-foreground">{description}</p>}</CardContent></Card>;
}

export function StatsGrid({ children, className }: { children: React.ReactNode; className?: string }) { return <div className={`grid gap-4 sm:grid-cols-2 xl:grid-cols-4 ${className ?? ""}`}>{children}</div>; }
