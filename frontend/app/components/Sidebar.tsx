"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { RelatedScenario, withBasePath } from "../types/chat";

interface SidebarProps {
  lob?: "email" | "voice" | "chat";
  scenarios: RelatedScenario[];
  activeCategory: string;
  activeScenarioId?: string;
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
  isOpen,
  onClose,
  onSelectCategory,
  onSelectScenario,
}: SidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const q = searchQuery.trim().toLowerCase();

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const s of scenarios) {
      counts.set(s.category, (counts.get(s.category) ?? 0) + 1);
    }
    const sorted = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12)
      .map(([name]) => name);
    return ["All", ...sorted];
  }, [scenarios]);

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
        className={`fixed inset-y-0 left-0 z-40 flex w-76 flex-col border-r border-slate-800/80 bg-slate-950 text-slate-100 transition-transform duration-200 ease-out md:static md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Top Brand Header */}
        <div className="relative flex items-center justify-between border-b border-slate-800/80 px-4 py-4">
          <Link href="/" className="flex items-center gap-3 group">
            <Image
              src={withBasePath("/dr-it-logo-transparent.png")}
              alt="Planet X Logo"
              width={36}
              height={36}
              className="h-9 w-9 shrink-0 object-contain"
            />
            <div>
              <p className="text-sm font-bold tracking-wide text-white group-hover:text-red-400 transition">
                PLANET <span className="text-red-500">X</span> ·{" "}
                {lob.toUpperCase()} QMS
              </p>
              <p className="text-[11px] text-slate-400">
                &larr; All QMS Workspaces
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white md:hidden"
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
        <div className="border-b border-slate-800/80 px-3.5 pt-3.5 pb-3">
          <div className="relative">
            <svg
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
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
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${scenarios.length || ""} SOPs & templates...`}
              className="w-full rounded-xl border border-slate-800 bg-slate-900 py-2 pr-8 pl-9 text-xs text-white placeholder:text-slate-500 transition focus:border-red-500 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-white"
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

        {/* Categories Filter Pills */}
        <div className="border-b border-slate-800/80 px-3.5 py-3">
          <p className="mb-2 px-1 text-[10px] font-semibold tracking-widest text-slate-500 uppercase">
            SOP Categories
          </p>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onSelectCategory(cat)}
                  className={`rounded-lg px-2 py-1 text-[11px] font-medium transition ${
                    isSelected
                      ? "bg-red-600 text-white shadow-xs"
                      : "bg-slate-900 text-slate-300 ring-1 ring-slate-800 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* All SOPs List */}
        <div className="flex-1 overflow-y-auto px-3 pt-3 pb-4">
          <div className="mb-2 flex items-center justify-between px-2">
            <p className="text-[10px] font-semibold tracking-widest text-slate-500 uppercase">
              All SOPs &amp; Templates
            </p>
            <span className="rounded-full bg-slate-900 px-2 py-0.5 text-[10px] font-semibold text-slate-300 ring-1 ring-slate-800">
              {filteredScenarios.length} / {scenarios.length}
            </span>
          </div>

          <div className="space-y-1">
            {visibleScenarios.map((item) => {
              const isActive = item.id === activeScenarioId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectScenario(item);
                    onClose();
                  }}
                  className={`group relative flex w-full flex-col rounded-xl px-3 py-2 text-left transition ${
                    isActive
                      ? "bg-slate-900 text-white ring-1 ring-slate-700"
                      : "text-slate-300 hover:bg-slate-900/70 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <span
                      className="absolute top-2 bottom-2 left-0 w-1 rounded-r-full bg-red-500"
                      aria-hidden="true"
                    />
                  )}
                  <span className="pl-1 text-xs font-medium leading-snug">
                    {item.scenario}
                  </span>
                  <span className="mt-0.5 pl-1 text-[10px] text-slate-500 group-hover:text-slate-400">
                    {item.category}
                  </span>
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
        </div>

        {/* Footer */}
        <div className="border-t border-slate-800/80 p-3">
          <div className="flex items-center justify-between rounded-xl bg-slate-900/90 px-3 py-2.5 ring-1 ring-slate-800">
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-xs shadow-emerald-500/50" />
              <span>System Online</span>
            </div>
            <Link
              href="/login"
              className="rounded-lg bg-slate-800 px-2.5 py-1 text-xs font-medium text-white transition hover:bg-red-600"
            >
              Sign in
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
