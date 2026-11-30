import { splitProps, type JSX } from "solid-js";
import { cn } from "@/utils/cn";

export function Card(props: JSX.HTMLAttributes<HTMLDivElement>) {
  const [local, others] = splitProps(props, ["class"]);

  return (
    <div
      class={cn(
        "rounded-xl border border-slate-800 bg-slate-900/70 p-6 shadow-sm backdrop-blur-sm",
        local.class,
      )}
      {...others}
    />
  );
}
