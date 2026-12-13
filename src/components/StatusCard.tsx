import { CheckCircle2, Loader2, XCircle, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import type { StageStatus } from "@/types/application";

const STATUS_META: Record<StageStatus, { label: string; icon: LucideIcon; className: string }> = {
  processing: {
    label: "Processing",
    icon: Loader2,
    className: "bg-warning-soft text-warning",
  },
  completed: {
    label: "Completed",
    icon: CheckCircle2,
    className: "bg-success-soft text-success",
  },
  failed: {
    label: "Failed",
    icon: XCircle,
    className: "bg-destructive/10 text-destructive",
  },
};

interface StatusCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  status: StageStatus;
}

export function StatusCard({ icon: Icon, title, description, status }: StatusCardProps) {
  const meta = STATUS_META[status];
  const StatusIcon = meta.icon;

  return (
    <li className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 gap-y-3 rounded-xl border border-border bg-background p-4 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="font-semibold text-foreground">{title}</p>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <span
        className={cn(
          "col-start-2 inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold sm:col-start-3",
          meta.className,
        )}
      >
        <StatusIcon
          className={cn("size-3.5", status === "processing" && "animate-spin")}
          aria-hidden="true"
        />
        {meta.label}
      </span>
    </li>
  );
}
