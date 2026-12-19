import Image from "next/image";
import Link from "next/link";
import { withBasePath } from "../types/chat";

export default function MyntraChatPage() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-white to-slate-100 p-6 font-sans text-slate-900 dark:from-zinc-950 dark:via-zinc-950 dark:to-zinc-900 dark:text-zinc-100">
      <div className="w-full max-w-lg rounded-3xl border border-slate-200/80 bg-white p-8 text-center shadow-lg shadow-slate-200/50 dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-none">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-400 dark:ring-emerald-900/50">
          <svg
            className="h-7 w-7"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </div>

        <div className="mb-3 flex items-center justify-center gap-2">
          <Image
            src={withBasePath("/dr-it-logo-transparent.png")}
            alt="Planet X Logo"
            width={22}
            height={22}
            className="h-5 w-5 object-contain"
          />
          <span className="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-zinc-400">
            PLANET <span className="text-red-600">X</span> · QMS
          </span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight">Myntra Chat QMS</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-zinc-400">
          Live chat SOP guidance, quick chat macros, and quality checks are
          coming soon.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            &larr; Back to QMS Hub
          </Link>
          <Link
            href="/myntra-voice"
            className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-red-700"
          >
            Open Myntra Voice QMS
          </Link>
        </div>
      </div>
    </div>
  );
}
