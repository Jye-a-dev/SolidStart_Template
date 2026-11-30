import { splitProps, type JSX } from "solid-js";
import { cn } from "@/utils/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends JSX.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-sky-500 text-slate-950 hover:bg-sky-400 focus-visible:ring-sky-400 shadow-sm shadow-sky-500/20",
  secondary:
    "bg-slate-800 text-slate-100 hover:bg-slate-700 border border-slate-700 focus-visible:ring-slate-500",
  ghost: "text-slate-300 hover:bg-slate-800/70 hover:text-white focus-visible:ring-slate-500",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-xs",
  md: "h-10 px-4 text-sm",
  lg: "h-11 px-5 text-base",
};

export function Button(props: ButtonProps) {
  const [local, others] = splitProps(props, ["variant", "size", "class", "type"]);

  return (
    <button
      type={local.type ?? "button"}
      class={cn(
        "inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
        variantClasses[local.variant ?? "primary"],
        sizeClasses[local.size ?? "md"],
        local.class,
      )}
      {...others}
    />
  );
}
