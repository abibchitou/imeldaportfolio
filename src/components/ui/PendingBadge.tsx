import { AlertCircle } from "lucide-react";
import { isDev } from "@/lib/env";

interface PendingBadgeProps {
  label: string;
}

/** Repère « information manquante » : affiché en développement uniquement. */
export function PendingBadge({ label }: PendingBadgeProps) {
  if (!isDev) return null;

  return (
    <span className="inline-flex items-center gap-2 border border-bordeaux/50 bg-bordeaux/10 px-3 py-1 text-xs tracking-wide text-ivory/80">
      <AlertCircle className="h-3.5 w-3.5 text-bordeaux-soft" aria-hidden="true" />
      {label}
    </span>
  );
}
