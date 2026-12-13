import { FileText, Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="relative flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-card">
        <FileText className="size-[18px]" strokeWidth={2.2} aria-hidden="true" />
        <Sparkles
          className="absolute -right-1 -top-1 size-3.5 rounded-full bg-background p-[1px] text-primary"
          strokeWidth={2.4}
          aria-hidden="true"
        />
      </span>
      <span className="font-display text-[17px] font-semibold tracking-tight text-foreground">
        AI Job Assistant
      </span>
    </span>
  );
}
