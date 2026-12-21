import type { ReactNode } from "react";

export type CategoryMeta = {
  badgeClass: string;
  iconColor: string;
  lightIconColor: string;
  icon: (className?: string) => ReactNode;
};

export function getCategoryMeta(category: string): CategoryMeta {
  const c = category.toLowerCase();

  if (c === "all") {
    return {
      badgeClass: "bg-slate-800/90 text-slate-200 ring-slate-700/80",
      iconColor: "text-slate-300",
      lightIconColor: "text-slate-500 dark:text-zinc-400",
      icon: (cls = "h-3.5 w-3.5") => (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="7" height="7" x="3" y="3" rx="1" />
          <rect width="7" height="7" x="14" y="3" rx="1" />
          <rect width="7" height="7" x="14" y="14" rx="1" />
          <rect width="7" height="7" x="3" y="14" rx="1" />
        </svg>
      ),
    };
  }

  if (c.includes("refund")) {
    return {
      badgeClass: "bg-emerald-500/12 text-emerald-400 ring-emerald-500/25",
      iconColor: "text-emerald-400",
      lightIconColor: "text-emerald-600 dark:text-emerald-400",
      icon: (cls = "h-3.5 w-3.5") => (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
          <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
        </svg>
      ),
    };
  }

  if (c.includes("delivery") || c.includes("ship")) {
    return {
      badgeClass: "bg-sky-500/12 text-sky-400 ring-sky-500/25",
      iconColor: "text-sky-400",
      lightIconColor: "text-sky-600 dark:text-sky-400",
      icon: (cls = "h-3.5 w-3.5") => (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
          <path d="M15 18H9" />
          <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
          <circle cx="17" cy="18" r="2" />
          <circle cx="7" cy="18" r="2" />
        </svg>
      ),
    };
  }

  if (c.includes("exchange")) {
    return {
      badgeClass: "bg-indigo-500/12 text-indigo-400 ring-indigo-500/25",
      iconColor: "text-indigo-400",
      lightIconColor: "text-indigo-600 dark:text-indigo-400",
      icon: (cls = "h-3.5 w-3.5") => (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m17 2 4 4-4 4" />
          <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
          <path d="m7 22-4-4 4-4" />
          <path d="M21 13v1a4 4 0 0 1-4 4H3" />
        </svg>
      ),
    };
  }

  if (c.includes("return") || c.includes("pickup")) {
    return {
      badgeClass: "bg-amber-500/12 text-amber-400 ring-amber-500/25",
      iconColor: "text-amber-400",
      lightIconColor: "text-amber-600 dark:text-amber-400",
      icon: (cls = "h-3.5 w-3.5") => (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 14 4 9l5-5" />
          <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" />
        </svg>
      ),
    };
  }

  if (c.includes("order")) {
    return {
      badgeClass: "bg-cyan-500/12 text-cyan-400 ring-cyan-500/25",
      iconColor: "text-cyan-400",
      lightIconColor: "text-cyan-600 dark:text-cyan-400",
      icon: (cls = "h-3.5 w-3.5") => (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m7.5 4.27 9 5.15" />
          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
          <path d="m3.3 7 8.7 5 8.7-5" />
          <path d="M12 22V12" />
        </svg>
      ),
    };
  }

  if (c.includes("account") || c.includes("security")) {
    return {
      badgeClass: "bg-violet-500/12 text-violet-400 ring-violet-500/25",
      iconColor: "text-violet-400",
      lightIconColor: "text-violet-600 dark:text-violet-400",
      icon: (cls = "h-3.5 w-3.5") => (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
    };
  }

  if (c.includes("app") || c.includes("trouble")) {
    return {
      badgeClass: "bg-fuchsia-500/12 text-fuchsia-400 ring-fuchsia-500/25",
      iconColor: "text-fuchsia-400",
      lightIconColor: "text-fuchsia-600 dark:text-fuchsia-400",
      icon: (cls = "h-3.5 w-3.5") => (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
          <path d="M12 18h.01" />
        </svg>
      ),
    };
  }

  if (c.includes("claim") || c.includes("declined")) {
    return {
      badgeClass: "bg-rose-500/12 text-rose-400 ring-rose-500/25",
      iconColor: "text-rose-400",
      lightIconColor: "text-rose-600 dark:text-rose-400",
      icon: (cls = "h-3.5 w-3.5") => (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
          <path d="M12 9v4" />
          <path d="M12 17h.01" />
        </svg>
      ),
    };
  }

  if (c.includes("coupon") || c.includes("offer")) {
    return {
      badgeClass: "bg-orange-500/12 text-orange-400 ring-orange-500/25",
      iconColor: "text-orange-400",
      lightIconColor: "text-orange-600 dark:text-orange-400",
      icon: (cls = "h-3.5 w-3.5") => (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
          <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
        </svg>
      ),
    };
  }

  if (c.includes("voice") || c.includes("escalation") || c.includes("redial")) {
    return {
      badgeClass: "bg-teal-500/12 text-teal-400 ring-teal-500/25",
      iconColor: "text-teal-400",
      lightIconColor: "text-teal-600 dark:text-teal-400",
      icon: (cls = "h-3.5 w-3.5") => (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      ),
    };
  }

  return {
    badgeClass: "bg-slate-800/90 text-slate-300 ring-slate-700/80",
    iconColor: "text-slate-400",
    lightIconColor: "text-slate-500 dark:text-zinc-400",
    icon: (cls = "h-3.5 w-3.5") => (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
        <path d="M14 2v4a2 2 0 0 0 2 2h4" />
        <path d="M10 9H8" />
        <path d="M16 13H8" />
        <path d="M16 17H8" />
      </svg>
    ),
  };
}
