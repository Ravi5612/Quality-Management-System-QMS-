import Image from "next/image";
import Link from "next/link";
import { withBasePath } from "./types/chat";

const WORKSPACES = [
  {
    href: "/myntra-email",
    title: "Myntra Email",
    subtitle: "558+ SOPs & Client-Approved Templates",
    description:
      "SOP fatal prevention checks, Gemini AI guidance, screenshot analysis, and ready-to-copy email responses.",
    status: "Live",
    live: true,
    iconWrap:
      "bg-red-50 text-red-600 ring-red-100 dark:bg-red-950/50 dark:text-red-400 dark:ring-red-900/50",
    icon: (
      <svg
        className="h-6 w-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    href: "/myntra-voice",
    title: "Myntra Voice",
    subtitle: "Call Scripts, Redial & Voice SOPs",
    description:
      "Call Drop Redial (English/Hindi), Call Transfer, OTP Auth, and mandatory Voice compliance checks.",
    status: "Live",
    live: true,
    iconWrap:
      "bg-sky-50 text-sky-600 ring-sky-100 dark:bg-sky-950/50 dark:text-sky-400 dark:ring-sky-900/50",
    icon: (
      <svg
        className="h-6 w-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    href: "/myntra-chat",
    title: "Myntra Chat",
    subtitle: "Live Chat Macros & Global SOPs",
    description:
      "Instant chat responses, fatal-check guidance, and 3-level SA disposition rules for chat support.",
    status: "Live",
    live: true,
    iconWrap:
      "bg-emerald-50 text-emerald-600 ring-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-400 dark:ring-emerald-900/50",
    icon: (
      <svg
        className="h-6 w-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
];

export default function QmsHubPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-gradient-to-br from-slate-50 via-white to-slate-100 font-sans text-slate-900 dark:from-zinc-950 dark:via-zinc-950 dark:to-zinc-900 dark:text-zinc-100">
      {/* Top Bar */}
      <header className="border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/80">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <Image
              src={withBasePath("/dr-it-logo-transparent.png")}
              alt="Planet X Logo"
              width={36}
              height={36}
              className="h-9 w-9 shrink-0 object-contain"
            />
            <div>
              <p className="text-sm font-bold tracking-wide text-slate-900 dark:text-white">
                PLANET <span className="text-red-600">X</span> · QMS
              </p>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400">
                Quality Management AI Hub
              </p>
            </div>
          </div>

          <Link
            href="/login"
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-red-900 dark:hover:bg-red-950/40 dark:hover:text-red-400"
          >
            Sign in
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 py-12 sm:px-6">
        <div className="relative text-center">
          <div
            className="pointer-events-none absolute top-0 left-1/2 h-32 w-72 -translate-x-1/2 rounded-full bg-red-500/10 blur-3xl"
            aria-hidden="true"
          />
          <span className="relative inline-flex items-center gap-1.5 rounded-full border border-red-200/80 bg-red-50/80 px-3 py-1 text-[11px] font-semibold tracking-wide text-red-600 uppercase dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-400">
            Select Your Process
          </span>
          <h1 className="relative mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Planet X QMS Workspaces
          </h1>
          <p className="relative mx-auto mt-2.5 max-w-xl text-sm text-slate-500 sm:text-base dark:text-zinc-400">
            Choose your Myntra support channel to access SOP mandatory checks,
            AI guidance, and approved response templates.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {WORKSPACES.map((ws) => (
            <Link
              key={ws.href}
              href={ws.href}
              className={`group flex flex-col rounded-2xl border bg-white p-6 shadow-xs transition duration-150 dark:bg-zinc-900/90 ${
                ws.live
                  ? "border-slate-200 hover:-translate-y-1 hover:border-red-300 hover:shadow-lg hover:shadow-slate-200/60 dark:border-zinc-800 dark:hover:border-red-800 dark:hover:shadow-none"
                  : "border-slate-200/70 opacity-85 hover:opacity-100 dark:border-zinc-800/80"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ring-1 ${ws.iconWrap}`}
                >
                  {ws.icon}
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    ws.live
                      ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-400 dark:ring-emerald-900/50"
                      : "bg-slate-100 text-slate-500 ring-1 ring-slate-200 dark:bg-zinc-800 dark:text-zinc-400 dark:ring-zinc-700"
                  }`}
                >
                  {ws.status}
                </span>
              </div>

              <h2 className="mt-5 text-lg font-bold text-slate-900 group-hover:text-red-600 dark:text-white dark:group-hover:text-red-400">
                {ws.title}
              </h2>
              <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-zinc-400">
                {ws.subtitle}
              </p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                {ws.description}
              </p>

              <div
                className={`mt-5 inline-flex items-center gap-1.5 text-sm font-semibold ${
                  ws.live
                    ? "text-red-600 dark:text-red-400"
                    : "text-slate-500 dark:text-zinc-400"
                }`}
              >
                <span>{ws.live ? "Open Workspace" : "View Status"}</span>
                <svg
                  className="h-4 w-4 transition group-hover:translate-x-1"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
