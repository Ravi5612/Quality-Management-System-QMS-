"use client";

import Image from "next/image";
import { useState } from "react";
import { Message, RelatedScenario, withBasePath } from "../types/chat";

interface ChatMessageProps {
  message: Message;
  lob?: "email" | "voice" | "chat";
  onSelectScenario?: (scenario: RelatedScenario) => void;
}

export function ChatMessage({ message, lob, onSelectScenario }: ChatMessageProps) {
  const isVoice = lob === "voice";
  const isChat = lob === "chat";
  const isVoiceOrChat = isVoice || isChat;
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string>(
    message.scenarioId || "primary",
  );
  const [editedTemplates, setEditedTemplates] = useState<
    Record<string, string>
  >({});

  const isUser = message.role === "user";

  const copyToClipboard = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const hasSopCard =
    !isUser &&
    (Boolean(message.mandatoryChecks?.length) ||
      Boolean(message.agentGuidance?.length) ||
      Boolean(message.emailTemplate));

  // Build combined list of primary + related cases for instant split-view switching
  const allCases: RelatedScenario[] = hasSopCard
    ? [
        {
          id: message.scenarioId || "primary",
          category: message.category || "SOP",
          scenario: message.scenario || "Matched Scenario",
          mandatoryChecks: message.mandatoryChecks,
          agentGuidance: message.agentGuidance,
          emailSubject: message.emailSubject,
          emailTemplate: message.emailTemplate,
        },
        ...(message.relatedScenarios ?? []).filter(
          (r) => r.id !== message.scenarioId,
        ),
      ]
    : [];

  const activeCase =
    allCases.find((c) => c.id === selectedId) ?? allCases[0] ?? null;

  const activeEmailBody = activeCase
    ? editedTemplates[activeCase.id] ?? activeCase.emailTemplate ?? ""
    : "";

  const hasRelatedSplit = hasSopCard && allCases.length > 1;

  return (
    <div
      className={`group flex w-full gap-3.5 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      {!isUser && (
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-1 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
          <Image
            src={withBasePath("/dr-it-logo-transparent.png")}
            alt="Planet X AI"
            width={24}
            height={24}
            className="h-full w-full object-contain"
          />
        </div>
      )}

      <div
        className={`flex min-w-0 max-w-[96%] flex-col ${
          hasSopCard ? "w-full flex-1 sm:max-w-[96%]" : "sm:max-w-[80%]"
        } ${isUser ? "items-end" : "items-start"}`}
      >
        {hasSopCard && activeCase ? (
          <div className="w-full overflow-hidden rounded-2xl rounded-bl-sm border border-slate-200/90 bg-white text-sm text-slate-800 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">
            {/* Image Analysis Summary (if image was uploaded) */}
            {message.imageSummary && (
              <div className="border-b border-sky-200/80 bg-sky-50/70 px-4 py-3 dark:border-sky-900/50 dark:bg-sky-950/25">
                <p className="mb-1 text-xs font-bold tracking-wide text-sky-700 uppercase dark:text-sky-400">
                  Image Read Summary
                </p>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-zinc-300">
                  {message.imageSummary}
                </p>
              </div>
            )}

            <div
              className={
                hasRelatedSplit
                  ? "grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] lg:items-stretch"
                  : "block"
              }
            >
              {/* Left Panel: Matching / Related Cases List */}
              {hasRelatedSplit && (
                <div className="min-w-0 border-b border-slate-200 bg-slate-50/70 lg:relative lg:border-r lg:border-b-0 dark:border-zinc-800 dark:bg-zinc-950/50">
                  <div className="flex flex-col p-3 lg:absolute lg:inset-0">
                    <div className="mb-2.5 flex shrink-0 items-center justify-between px-1">
                      <p className="text-xs font-bold tracking-wide text-slate-700 uppercase dark:text-zinc-300">
                        Matching Cases
                      </p>
                      <span className="rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-600 dark:bg-red-950/40 dark:text-red-400">
                        {allCases.length} found
                      </span>
                    </div>

                    <div className="panel-scroll max-h-[320px] space-y-2 overflow-y-auto pr-1 pb-2 lg:min-h-0 lg:max-h-none lg:flex-1">
                      {allCases.map((item, idx) => {
                        const isSelected = item.id === activeCase.id;
                        const itemBody =
                          editedTemplates[item.id] ?? item.emailTemplate ?? "";
                        return (
                          <div
                            key={item.id}
                            onClick={() => setSelectedId(item.id)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                setSelectedId(item.id);
                              }
                            }}
                            className={`flex cursor-pointer items-start justify-between gap-2 rounded-xl border p-2.5 transition ${
                              isSelected
                                ? "border-red-500 bg-white shadow-xs ring-1 ring-red-500/20 dark:border-red-500 dark:bg-zinc-900"
                                : "border-slate-200/80 bg-white/80 hover:border-red-300 hover:bg-white dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-red-800"
                            }`}
                          >
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-semibold leading-snug text-slate-900 dark:text-zinc-100">
                                {item.scenario}
                              </p>
                              <p className="mt-1 text-[11px] text-slate-500 dark:text-zinc-400">
                                {idx === 0 ? "Best Match · " : ""}
                                {item.category}
                              </p>
                            </div>

                            {itemBody && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  copyToClipboard(itemBody, `list-${item.id}`);
                                }}
                                className="shrink-0 rounded-lg bg-red-600 px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-red-700"
                              >
                                {copiedId === `list-${item.id}`
                                  ? "COPIED"
                                  : "COPY"}
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Right Panel: Quick Preview (Checks + Guidance + Editable Email Template) */}
              <div className="min-w-0 space-y-3.5 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-zinc-800">
                  <div className="flex min-w-0 flex-wrap items-center gap-2.5">
                    <span className="shrink-0 rounded-md bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-600 ring-1 ring-red-100 dark:bg-red-950/40 dark:text-red-400 dark:ring-red-900/50">
                      {activeCase.category}
                    </span>
                    <h3 className="min-w-0 break-words text-base font-semibold leading-snug text-slate-900 dark:text-zinc-100">
                      {activeCase.scenario}
                    </h3>
                  </div>
                </div>

                {/* Mandatory Quality Checks */}
                {activeCase.mandatoryChecks &&
                  activeCase.mandatoryChecks.length > 0 && (
                    <div className="rounded-xl border border-red-200/80 bg-red-50/60 p-3.5 dark:border-red-900/50 dark:bg-red-950/25">
                      <p className="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wide text-red-700 uppercase dark:text-red-400">
                        <svg
                          className="h-4 w-4"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                        >
                          <path d="M12 9v4" />
                          <path d="M12 17h.01" />
                          <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                        </svg>
                        Mandatory Quality Checks (Fatal Prevention)
                      </p>
                      <ul className="space-y-1.5 text-sm leading-relaxed text-slate-700 dark:text-zinc-300">
                        {activeCase.mandatoryChecks.map((check, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                            <span>{check}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                {/* Agent Guidance */}
                {activeCase.agentGuidance &&
                  activeCase.agentGuidance.length > 0 && (
                    <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/50">
                      <p className="mb-2 text-xs font-bold tracking-wide text-slate-700 uppercase dark:text-zinc-300">
                        Advisor Action Steps
                      </p>
                      <ul className="space-y-1.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                        {activeCase.agentGuidance.map((step, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="font-semibold text-slate-400">
                              {idx + 1}.
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                {/* Editable & Copyable Email Template */}
                {activeCase.emailTemplate && (
                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-zinc-800 dark:bg-zinc-950">
                    <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100/80 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900">
                      <div className="min-w-0">
                        <p className="text-xs font-bold tracking-wide text-slate-600 uppercase dark:text-zinc-400">
                          {isVoice
                            ? "Voice Call Script (Editable)"
                            : isChat
                              ? "Live Chat Response (Editable)"
                              : "Email Template (Editable)"}
                        </p>
                        {!isVoiceOrChat && activeCase.emailSubject && (
                          <p className="truncate text-sm font-medium text-slate-800 dark:text-zinc-200">
                            Subject: {activeCase.emailSubject}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          copyToClipboard(
                            activeEmailBody,
                            `email-${activeCase.id}`,
                          )
                        }
                        className="ml-3 inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white shadow-2xs transition hover:bg-red-700 active:scale-[0.98]"
                      >
                        {copiedId === `email-${activeCase.id}` ? (
                          <>
                            <svg
                              className="h-3.5 w-3.5"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                            >
                              <path d="M20 6 9 17l-5-5" />
                            </svg>
                            Copied!
                          </>
                        ) : (
                          <>
                            <svg
                              className="h-3.5 w-3.5"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <rect
                                width="14"
                                height="14"
                                x="8"
                                y="8"
                                rx="2"
                                ry="2"
                              />
                              <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                            </svg>
                            {isVoice
                              ? "Copy Script"
                              : isChat
                                ? "Copy Chat Reply"
                                : "Copy Email"}
                          </>
                        )}
                      </button>
                    </div>
                    <textarea
                      value={activeEmailBody}
                      onChange={(e) =>
                        setEditedTemplates((prev) => ({
                          ...prev,
                          [activeCase.id]: e.target.value,
                        }))
                      }
                      rows={isVoiceOrChat ? 7 : 11}
                      className="w-full resize-y bg-white p-4 font-sans text-sm leading-relaxed text-slate-700 focus:outline-none dark:bg-zinc-950 dark:text-zinc-300"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div
            className={`rounded-2xl px-4 py-3 text-[15px] leading-relaxed whitespace-pre-wrap ${
              isUser
                ? "rounded-br-sm bg-gradient-to-br from-red-600 to-red-700 text-white shadow-sm shadow-red-600/15"
                : "rounded-bl-sm border border-slate-200/90 bg-white text-slate-800 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
            }`}
          >
            {message.imageUrl && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={message.imageUrl}
                alt="Uploaded attachment"
                className="mb-2 max-h-60 w-auto rounded-xl border border-white/20 object-contain"
              />
            )}
            {message.imageSummary && (
              <div className="mb-2 rounded-lg border border-sky-200 bg-sky-50 p-2.5 text-sm text-slate-700 dark:border-sky-900/50 dark:bg-sky-950/30 dark:text-zinc-300">
                <span className="font-semibold text-sky-700 dark:text-sky-400">
                  Image Read:{" "}
                </span>
                {message.imageSummary}
              </div>
            )}
            {message.content}
            {!isUser &&
              message.relatedScenarios &&
              message.relatedScenarios.length > 0 &&
              onSelectScenario && (
                <div className="mt-3 border-t border-slate-200/80 pt-3 dark:border-zinc-800">
                  <p className="mb-2 text-xs font-bold tracking-wide text-slate-600 uppercase dark:text-zinc-400">
                    Related / Matching Cases (Click to select)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {message.relatedScenarios.map((rel) => (
                      <button
                        key={rel.id}
                        type="button"
                        onClick={() => onSelectScenario(rel)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-left text-xs font-medium text-slate-700 transition hover:border-red-300 hover:bg-red-50 hover:text-red-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-red-800 dark:hover:bg-red-950/40 dark:hover:text-red-300"
                      >
                        <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 ring-1 ring-slate-200 dark:bg-zinc-900 dark:text-zinc-400 dark:ring-zinc-700">
                          {rel.category}
                        </span>
                        <span>{rel.scenario}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
          </div>
        )}

        <div className="mt-1.5 flex items-center gap-2 px-1 text-xs text-slate-400 dark:text-zinc-500">
          <span>{message.timestamp}</span>
          {!isUser && !hasSopCard && (
            <button
              type="button"
              onClick={() => copyToClipboard(message.content, `msg-${message.id}`)}
              className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 opacity-0 transition hover:bg-slate-100 hover:text-slate-700 group-hover:opacity-100 dark:hover:bg-zinc-800 dark:hover:text-zinc-300"
              aria-label="Copy message"
            >
              {copiedId === `msg-${message.id}` ? "Copied" : "Copy"}
            </button>
          )}
        </div>
      </div>

      {isUser && (
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-[11px] font-semibold text-white shadow-xs dark:bg-zinc-800">
          You
        </div>
      )}
    </div>
  );
}
