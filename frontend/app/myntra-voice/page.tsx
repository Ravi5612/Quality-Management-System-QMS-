import Image from "next/image";
import Link from "next/link";
import { withBasePath } from "../types/chat";

export default function MyntraVoicePage() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-white to-slate-100 p-6 font-sans text-slate-900 dark:from-zinc-950 dark:via-zinc-950 dark:to-zinc-900 dark:text-zinc-100">
      <div className="w-full max-w-lg rounded-3xl border border-slate-200/80 bg-white p-8 text-center shadow-lg shadow-slate-200/50 dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-none">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-sky-600 ring-1 ring-sky-100 dark:bg-sky-950/50 dark:text-sky-400 dark:ring-sky-900/50">
          <svg
            className="h-7 w-7"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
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

        <h1 className="text-2xl font-bold tracking-tight">Myntra Voice QMS</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-zinc-400">
          Voice SOP guidance, call scripts, and mandatory quality checks are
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
            href="/myntra-email"
            className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-red-700"
          >
            Open Myntra Email QMS
          </Link>
        </div>
      </div>
    </div>
  );
}
