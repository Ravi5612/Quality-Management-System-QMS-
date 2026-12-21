"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { RelatedScenario, withBasePath } from "../types/chat";
import { getCategoryMeta } from "./categoryMeta";

interface SidebarProps {
  lob?: "email" | "voice" | "chat";
  scenarios: RelatedScenario[];
  activeCategory: string;
  activeScenarioId?: string;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  isOpen: boolean;
  onClose: () => void;
  onSelectCategory: (category: string) => void;
  onSelectScenario: (scenario: RelatedScenario) => void;
}

const THEME_STORAGE_KEY = "qms-sidebar-theme";
const THEME_EVENT = "qms-sidebar-theme-change";

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getThemeSnapshot(): "dark" | "light" {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === "light"
      ? "light"
      : "dark";
  } catch {
    return "dark";
  }
}

function setStoredTheme(next: "dark" | "light") {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // Ignore storage errors
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

export function Sidebar({
  lob = "email",
  scenarios,
  activeCategory,
  activeScenarioId,
  searchQuery,
  onSearchChange,
  isOpen,
  onClose,
  onSelectCategory,
  onSelectScenario,
}: SidebarProps) {
  const theme = useSyncExternalStore<"dark" | "light">(
    subscribeTheme,
    getThemeSnapshot,
    () => "dark",
  );
  const isLight = theme === "light";
  const q = searchQuery.trim().toLowerCase();

  const filteredScenarios = useMemo(() => {
    return scenarios.filter((s) => {
      const matchesCategory =
        activeCategory === "All" ||
        s.category.toLowerCase() === activeCategory.toLowerCase();
      if (!q) return matchesCategory;
      const matchesSearch =
        s.scenario.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        (s.emailTemplate?.toLowerCase().includes(q) ?? false);
      return matchesCategory && matchesSearch;
    });
  }, [scenarios, activeCategory, q]);

  const visibleScenarios = filteredScenarios.slice(0, 150);

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-950/60 backdrop-blur-xs md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-80 flex-col border-r shadow-xl transition-all duration-200 ease-out md:static md:translate-x-0 md:shadow-none ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } ${
          isLight
            ? "border-slate-200/90 bg-white text-slate-800"
            : "border-slate-800/80 bg-gradient-to-b from-slate-950 via-[#0a0f1c] to-slate-950 text-slate-100"
        }`}
      >
        {/* Top Brand Header */}
        <div
          className={`relative flex items-center justify-between border-b px-4 py-3.5 ${
            isLight ? "border-slate-200/80" : "border-slate-800/80"
          }`}
        >
          <Link href="/" className="group flex min-w-0 items-center gap-3">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl p-1.5 ring-1 transition group-hover:ring-red-500/40 ${
                isLight
                  ? "bg-slate-50 ring-slate-200"
                  : "bg-slate-900/90 ring-slate-800"
              }`}
            >
              <Image
                src={withBasePath("/dr-it-logo-transparent.png")}
                alt="Planet X Logo"
                width={32}
                height={32}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <p
                  className={`truncate text-sm font-bold tracking-wide transition group-hover:text-red-500 ${
                    isLight ? "text-slate-900" : "text-white"
                  }`}
                >
                  PLANET <span className="text-red-500">X</span>
                </p>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[9px] font-bold tracking-wider uppercase ring-1 ${
                    isLight
                      ? "bg-red-50 text-red-600 ring-red-200"
                      : "bg-red-500/15 text-red-400 ring-red-500/25"
                  }`}
                >
                  {lob}
                </span>
              </div>
              <p
                className={`mt-0.5 flex items-center gap-1 text-[11px] transition ${
                  isLight
                    ? "text-slate-500 group-hover:text-slate-700"
                    : "text-slate-400 group-hover:text-slate-300"
                }`}
              >
                <svg
                  className="h-3 w-3"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m12 19-7-7 7-7" />
                  <path d="M19 12H5" />
                </svg>
                All QMS Workspaces
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={onClose}
            className={`rounded-lg p-1.5 transition md:hidden ${
              isLight
                ? "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            }`}
            aria-label="Close sidebar"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        {/* Search SOPs */}
        <div
          className={`border-b px-3.5 py-3 ${
            isLight ? "border-slate-200/80" : "border-slate-800/70"
          }`}
        >
          <div className="group relative">
            <svg
              className={`pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transition group-focus-within:text-red-500 ${
                isLight ? "text-slate-400" : "text-slate-500"
              }`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                const next = e.target.value;
                onSearchChange(next);
                if (next.trim() && activeCategory !== "All") {
                  onSelectCategory("All");
                }
              }}
              placeholder={`Search ${scenarios.length || ""} SOPs & templates...`}
              className={`w-full rounded-xl border py-2 pr-8 pl-9 text-xs transition focus:border-red-500/70 focus:ring-2 focus:ring-red-500/15 focus:outline-none ${
                isLight
                  ? "border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:bg-white"
                  : "border-slate-800/90 bg-slate-900/90 text-white placeholder:text-slate-500 focus:bg-slate-900"
              }`}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                className={`absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-0.5 transition ${
                  isLight
                    ? "text-slate-400 hover:bg-slate-200 hover:text-slate-800"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
                aria-label="Clear search"
              >
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* All SOPs List (Full Height!) */}
        <div
          className={`flex-1 overflow-y-auto px-3 pt-3 pb-4 ${
            isLight ? "panel-scroll" : "sidebar-scroll"
          }`}
        >
          <div className="mb-2.5 flex items-center justify-between px-1.5">
            <p
              className={`flex items-center gap-1.5 text-[10px] font-semibold tracking-widest uppercase ${
                isLight ? "text-slate-500" : "text-slate-400"
              }`}
            >
              <svg
                className={`h-3 w-3 ${isLight ? "text-slate-500" : "text-slate-400"}`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
              </svg>
              {activeCategory === "All" ? "SOPs & Templates" : activeCategory}
            </p>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 tabular-nums ${
                isLight
                  ? "bg-slate-100 text-slate-700 ring-slate-200"
                  : "bg-slate-900 text-slate-300 ring-slate-800"
              }`}
            >
              {filteredScenarios.length} / {scenarios.length}
            </span>
          </div>

          {visibleScenarios.length === 0 ? (
            <div
              className={`mt-8 flex flex-col items-center rounded-2xl border border-dashed px-4 py-6 text-center ${
                isLight
                  ? "border-slate-300 bg-slate-50"
                  : "border-slate-800 bg-slate-900/40"
              }`}
            >
              <svg
                className={`mb-2 h-6 w-6 ${
                  isLight ? "text-slate-400" : "text-slate-500"
                }`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <p
                className={`text-xs font-medium ${
                  isLight ? "text-slate-700" : "text-slate-300"
                }`}
              >
                No matching SOPs found
              </p>
              <button
                type="button"
                onClick={() => {
                  onSearchChange("");
                  onSelectCategory("All");
                }}
                className={`mt-2.5 rounded-lg px-3 py-1 text-[11px] font-medium text-white transition hover:bg-red-600 ${
                  isLight ? "bg-slate-800" : "bg-slate-800"
                }`}
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="space-y-1.5">
              {visibleScenarios.map((item) => {
                const isActive = item.id === activeScenarioId;
                const meta = getCategoryMeta(item.category);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectScenario(item);
                      onClose();
                    }}
                    className={`group relative flex w-full items-start gap-2.5 rounded-xl px-2.5 py-2.5 text-left transition ${
                      isActive
                        ? isLight
                          ? "bg-red-50/90 text-slate-900 ring-1 ring-red-200"
                          : "bg-gradient-to-r from-red-500/15 via-slate-900 to-slate-900 text-white ring-1 ring-red-500/40"
                        : isLight
                          ? "text-slate-700 ring-1 ring-transparent hover:bg-red-50/90 hover:text-red-700 hover:ring-red-200"
                          : "text-slate-300 ring-1 ring-transparent hover:bg-red-500/15 hover:text-red-300 hover:ring-red-500/40"
                    }`}
                  >
                    {isActive && (
                      <span
                        className="absolute top-2 bottom-2 left-0 w-1 rounded-r-full bg-red-500 shadow-xs shadow-red-500/60"
                        aria-hidden="true"
                      />
                    )}
                    <div
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ring-1 transition ${
                        isActive
                          ? isLight
                            ? "bg-red-100 text-red-600 ring-red-200"
                            : "bg-red-500/20 text-red-400 ring-red-500/40"
                          : isLight
                            ? `bg-slate-100 ring-slate-200/80 ${meta.lightIconColor} group-hover:bg-red-100 group-hover:text-red-600 group-hover:ring-red-200`
                            : `${meta.badgeClass} group-hover:bg-red-500/20 group-hover:text-red-400 group-hover:ring-red-500/40`
                      }`}
                    >
                      {meta.icon("h-3.5 w-3.5")}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-xs font-medium leading-snug">
                        {item.scenario}
                      </p>
                      <p
                        className={`mt-1 truncate text-[10px] font-medium transition ${
                          isLight
                            ? "text-slate-500 group-hover:text-red-500/80"
                            : "text-slate-500 group-hover:text-red-400/80"
                        }`}
                      >
                        {item.category}
                      </p>
                    </div>
                    <svg
                      className={`mt-1.5 h-3.5 w-3.5 shrink-0 transition ${
                        isActive
                          ? isLight
                            ? "translate-x-0 text-red-600 opacity-100"
                            : "translate-x-0 text-red-400 opacity-100"
                          : isLight
                            ? "-translate-x-1 text-red-500 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                            : "-translate-x-1 text-red-400 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                      }`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </button>
                );
              })}

              {filteredScenarios.length > visibleScenarios.length && (
                <p className="px-2 py-2 text-center text-[11px] text-slate-500">
                  Showing {visibleScenarios.length} of {filteredScenarios.length}.
                  Use search or category filter to narrow down.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Footer with Light / Dark Theme Switch */}
        <div
          className={`space-y-2 border-t p-3 ${
            isLight ? "border-slate-200/80" : "border-slate-800/80"
          }`}
        >
          {/* Light / Dark Toggle */}
          <div
            className={`grid grid-cols-2 gap-1 rounded-xl p-1 ring-1 ${
              isLight
                ? "bg-slate-100 ring-slate-200"
                : "bg-slate-900/90 ring-slate-800"
            }`}
            role="group"
            aria-label="Sidebar theme"
          >
            <button
              type="button"
              onClick={() => setStoredTheme("light")}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-[11px] font-semibold transition ${
                isLight
                  ? "bg-white text-slate-900 shadow-xs ring-1 ring-slate-200"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <svg
                className={`h-3.5 w-3.5 ${isLight ? "text-amber-500" : ""}`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
              </svg>
              Light
            </button>
            <button
              type="button"
              onClick={() => setStoredTheme("dark")}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-[11px] font-semibold transition ${
                !isLight
                  ? "bg-slate-800 text-white shadow-xs ring-1 ring-slate-700"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <svg
                className={`h-3.5 w-3.5 ${!isLight ? "text-indigo-300" : ""}`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
              Dark
            </button>
          </div>

          <div
            className={`flex items-center justify-between rounded-xl px-3 py-2.5 ring-1 ${
              isLight
                ? "bg-slate-50 ring-slate-200"
                : "bg-slate-900/90 ring-slate-800/90"
            }`}
          >
            <div
              className={`flex items-center gap-2 text-xs font-medium ${
                isLight ? "text-slate-700" : "text-slate-300"
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>System Online</span>
            </div>
            <Link
              href="/login"
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-white transition hover:bg-red-600 ${
                isLight ? "bg-slate-900" : "bg-slate-800"
              }`}
            >
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                <polyline points="10 17 15 12 10 7" />
                <line x1="15" x2="3" y1="12" y2="12" />
              </svg>
              Sign in
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
