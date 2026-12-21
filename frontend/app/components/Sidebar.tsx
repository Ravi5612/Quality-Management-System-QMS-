"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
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
        className={`fixed inset-y-0 left-0 z-40 flex w-80 flex-col border-r border-slate-800/80 bg-gradient-to-b from-slate-950 via-[#0a0f1c] to-slate-950 text-slate-100 shadow-xl transition-transform duration-200 ease-out md:static md:translate-x-0 md:shadow-none ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Top Brand Header */}
        <div className="relative flex items-center justify-between border-b border-slate-800/80 px-4 py-3.5">
          <Link href="/" className="group flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900/90 p-1.5 ring-1 ring-slate-800 transition group-hover:ring-red-500/40">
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
                <p className="truncate text-sm font-bold tracking-wide text-white transition group-hover:text-red-400">
                  PLANET <span className="text-red-500">X</span>
                </p>
                <span className="rounded-md bg-red-500/15 px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-red-400 uppercase ring-1 ring-red-500/25">
                  {lob}
                </span>
              </div>
              <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-400 transition group-hover:text-slate-300">
                <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white md:hidden"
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
        <div className="border-b border-slate-800/70 px-3.5 py-3">
          <div className="group relative">
            <svg
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500 transition group-focus-within:text-red-400"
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
              className="w-full rounded-xl border border-slate-800/90 bg-slate-900/90 py-2 pr-8 pl-9 text-xs text-white placeholder:text-slate-500 transition focus:border-red-500/70 focus:bg-slate-900 focus:ring-2 focus:ring-red-500/15 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-0.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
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
        <div className="sidebar-scroll flex-1 overflow-y-auto px-3 pt-3 pb-4">
          <div className="mb-2.5 flex items-center justify-between px-1.5">
            <p className="flex items-center gap-1.5 text-[10px] font-semibold tracking-widest text-slate-400 uppercase">
              <svg className="h-3 w-3 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
              </svg>
              {activeCategory === "All" ? "SOPs & Templates" : activeCategory}
            </p>
            <span className="rounded-full bg-slate-900 px-2 py-0.5 text-[10px] font-semibold text-slate-300 ring-1 ring-slate-800 tabular-nums">
              {filteredScenarios.length} / {scenarios.length}
            </span>
          </div>

          {visibleScenarios.length === 0 ? (
            <div className="mt-8 flex flex-col items-center rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 px-4 py-6 text-center">
              <svg className="mb-2 h-6 w-6 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <p className="text-xs font-medium text-slate-300">
                No matching SOPs found
              </p>
              <button
                type="button"
                onClick={() => {
                  onSearchChange("");
                  onSelectCategory("All");
                }}
                className="mt-2.5 rounded-lg bg-slate-800 px-3 py-1 text-[11px] font-medium text-white transition hover:bg-red-600"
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
                        ? "bg-gradient-to-r from-red-500/15 via-slate-900 to-slate-900 text-white ring-1 ring-red-500/40"
                        : "text-slate-300 ring-1 ring-transparent hover:bg-slate-900/80 hover:text-white hover:ring-slate-800"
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
                          ? "bg-red-500/20 text-red-400 ring-red-500/40"
                          : meta.badgeClass
                      }`}
                    >
                      {meta.icon("h-3.5 w-3.5")}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-xs font-medium leading-snug">
                        {item.scenario}
                      </p>
                      <p className="mt-1 truncate text-[10px] font-medium text-slate-500 transition group-hover:text-slate-400">
                        {item.category}
                      </p>
                    </div>
                    <svg
                      className={`mt-1.5 h-3.5 w-3.5 shrink-0 transition ${
                        isActive
                          ? "translate-x-0 text-red-400 opacity-100"
                          : "-translate-x-1 text-slate-500 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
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

        {/* Footer */}
        <div className="border-t border-slate-800/80 p-3">
          <div className="flex items-center justify-between rounded-xl bg-slate-900/90 px-3 py-2.5 ring-1 ring-slate-800/90">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>System Online</span>
            </div>
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-white transition hover:bg-red-600"
            >
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
