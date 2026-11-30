import { splitProps, type JSX } from "solid-js";
import { cn } from "@/utils/cn";

type BadgeVariant = "default" | "success" | "info";

export interface BadgeProps extends JSX.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: "border-slate-700 bg-slate-800 text-slate-300",
  success: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  info: "border-sky-500/30 bg-sky-500/10 text-sky-300",
};

export function Badge(props: BadgeProps) {
  const [local, others] = splitProps(props, ["variant", "class"]);

  return (
    <span
      class={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        variantClasses[local.variant ?? "default"],
        local.class,
      )}
      {...others}
    />
  );
}
