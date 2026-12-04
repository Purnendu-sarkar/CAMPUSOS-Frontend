import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function PageHeader({ title, description, badge, actions, className }: { title: string; description?: string; badge?: ReactNode; actions?: ReactNode; className?: string }) {
  return <div className={cn("mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between", className)}><div><div className="mb-2 flex items-center gap-2">{badge}<h1 className="text-2xl font-semibold tracking-tight">{title}</h1></div>{description && <p className="max-w-2xl text-sm text-muted-foreground">{description}</p>}</div>{actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}</div>;
}
