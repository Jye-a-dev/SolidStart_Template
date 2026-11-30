import { A } from "@solidjs/router";
import { Layers, Sparkles } from "lucide-solid";
import type { ParentProps } from "solid-js";

export function MainLayout(props: ParentProps) {
  return (
    <div class="flex min-h-screen flex-col bg-slate-950 text-slate-100">
      <header class="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <div class="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <A
            href="/"
            class="flex items-center gap-2.5 text-base font-semibold tracking-tight text-white"
          >
            <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400">
              <Layers class="h-4 w-4" />
            </span>
            <span>SolidStart Template</span>
          </A>

          <nav class="flex items-center gap-2 text-sm text-slate-400">
            <span class="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-xs text-slate-300">
              <Sparkles class="h-3.5 w-3.5 text-sky-400" />
              SolidStart v2 + Tailwind v4
            </span>
          </nav>
        </div>
      </header>

      <main class="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6">{props.children}</main>

      <footer class="border-t border-slate-900 py-6 text-center text-xs text-slate-500">
        SolidStart Hybrid SSR Template &bull; Thin Routes + Feature-Based Architecture
      </footer>
    </div>
  );
}
