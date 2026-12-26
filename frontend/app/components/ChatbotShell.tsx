"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  CaseContext,
  Conversation,
  Message,
  RelatedScenario,
  SelectedImage,
  withBasePath,
} from "../types/chat";
import { getCategoryMeta } from "./categoryMeta";
import { ChatInput } from "./ChatInput";
import { ChatMessage } from "./ChatMessage";
import { Sidebar } from "./Sidebar";
import { TypingIndicator } from "./TypingIndicator";

function formatTime(): string {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

const INITIAL_CONVERSATION: Conversation = {
  id: "initial-chat",
  title: "New Chat",
  updatedAt: "",
  messages: [],
};

interface ChatbotShellProps {
  lob?: "email" | "voice" | "chat";
}

export function ChatbotShell({ lob = "email" }: ChatbotShellProps) {
  const [conversations, setConversations] = useState<Conversation[]>([
    INITIAL_CONVERSATION,
  ]);
  const activeId = INITIAL_CONVERSATION.id;
  const [input, setInput] = useState("");
  const [selectedImage, setSelectedImage] = useState<SelectedImage | null>(
    null,
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [scenarios, setScenarios] = useState<RelatedScenario[]>([]);
  const [caseContext, setCaseContext] = useState<CaseContext>({
    customerName: "",
    orderId: "",
    productName: "",
    incidentId: "",
    agentName: "",
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const categoryScrollRef = useRef<HTMLDivElement>(null);
  const isCategoryPausedRef = useRef(false);

  const activeConversation =
    conversations.find((c) => c.id === activeId) ?? conversations[0];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeConversation?.messages.length, isGenerating]);

  useEffect(() => {
    const apiBase =
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
    fetch(`${apiBase}/chat/scenarios?lob=${encodeURIComponent(lob)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { scenarios?: RelatedScenario[] } | null) => {
        if (data?.scenarios) {
          setScenarios(data.scenarios);
        }
      })
      .catch(() => {
        // Ignore if backend is offline
      });
  }, [lob]);

  const handleClearCurrent = () => {
    if (!activeConversation) return;
    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === activeConversation.id
          ? { ...conv, title: "New Chat", messages: [] }
          : conv,
      ),
    );
  };

  const getLastScenarioId = (): string | undefined => {
    const msgs = activeConversation?.messages ?? [];
    for (let i = msgs.length - 1; i >= 0; i--) {
      const sid = msgs[i].scenarioId;
      if (
        sid &&
        sid !== "greeting" &&
        sid !== "general_chat" &&
        sid !== "unmatched" &&
        sid !== "select_scenario"
      ) {
        return sid;
      }
    }
    return undefined;
  };

  const fetchSopGuidance = async (
    text: string,
    image?: SelectedImage | null,
    explicitScenarioId?: string,
    categoryFilter?: string,
    subScenario?: string,
  ): Promise<Partial<Message>> => {
    const apiBase =
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
    const lastScenarioId = getLastScenarioId();
    try {
      const res = await fetch(`${apiBase}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          lob,
          scenarioId: explicitScenarioId,
          subScenario,
          categoryFilter,
          lastScenarioId,
          customerName: caseContext.customerName,
          orderId: caseContext.orderId,
          productName: caseContext.productName,
          incidentId: caseContext.incidentId,
          agentName: caseContext.agentName,
          imageBase64: image?.base64,
          imageMimeType: image?.mimeType,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          reply: string;
          scenarioId?: string;
          category?: string;
          scenario?: string;
          mandatoryChecks?: string[];
          agentGuidance?: string[];
          emailSubject?: string;
          emailTemplate?: string;
          imageSummary?: string;
          relatedScenarios?: RelatedScenario[];
          extracted?: {
            customerName?: string | null;
            orderId?: string | null;
            productName?: string | null;
            incidentId?: string | null;
            agentName?: string | null;
          };
        };

        if (data.extracted) {
          setCaseContext((prev) => ({
            customerName: data.extracted?.customerName || prev.customerName,
            orderId: data.extracted?.orderId || prev.orderId,
            productName: data.extracted?.productName || prev.productName,
            incidentId: data.extracted?.incidentId || prev.incidentId,
            agentName: data.extracted?.agentName || prev.agentName,
          }));
        }

        return {
          content: data.reply,
          scenarioId: data.scenarioId,
          category: data.category,
          scenario: data.scenario,
          mandatoryChecks: data.mandatoryChecks,
          agentGuidance: data.agentGuidance,
          emailSubject: data.emailSubject,
          emailTemplate: data.emailTemplate,
          imageSummary: data.imageSummary,
          relatedScenarios: data.relatedScenarios,
        };
      }
    } catch {
      // Backend unreachable fallback
    }

    return {
      content:
        "Unable to reach the NestJS backend on http://localhost:3001. Please ensure the backend server is running.",
    };
  };

  const sendMessage = async (
    overrideText?: string,
    explicitScenarioId?: string,
    categoryFilter?: string,
    subScenario?: string,
  ) => {
    const trimmed = (overrideText ?? input).trim();
    const attachedImage = overrideText ? null : selectedImage;
    if ((!trimmed && !attachedImage) || isGenerating || !activeConversation) {
      return;
    }

    const displayText = trimmed || "Analyze this screenshot and guide me";
    const targetId = activeConversation.id;
    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: displayText,
      timestamp: formatTime(),
      imageUrl: attachedImage?.dataUrl,
    };

    if (!overrideText) {
      setInput("");
      setSelectedImage(null);
    }

    setConversations((prev) =>
      prev.map((conv) => {
        if (conv.id !== targetId) return conv;
        const isFirst = conv.messages.length === 0;
        return {
          ...conv,
          title: isFirst
            ? displayText.slice(0, 34) + (displayText.length > 34 ? "..." : "")
            : conv.title,
          updatedAt: formatTime(),
          messages: [...conv.messages, userMsg],
        };
      }),
    );

    setIsGenerating(true);
    try {
      const sopResponse = await fetchSopGuidance(
        displayText,
        attachedImage,
        explicitScenarioId,
        categoryFilter,
        subScenario,
      );
      const botMsg: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: sopResponse.content || "",
        timestamp: formatTime(),
        scenarioId: sopResponse.scenarioId,
        category: sopResponse.category,
        scenario: sopResponse.scenario,
        mandatoryChecks: sopResponse.mandatoryChecks,
        agentGuidance: sopResponse.agentGuidance,
        emailSubject: sopResponse.emailSubject,
        emailTemplate: sopResponse.emailTemplate,
        imageSummary: sopResponse.imageSummary,
        relatedScenarios: sopResponse.relatedScenarios,
      };

      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === targetId
            ? {
              ...conv,
              updatedAt: formatTime(),
              messages: [...conv.messages, botMsg],
            }
            : conv,
        ),
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const messages = activeConversation?.messages ?? [];

  const categoryEntries = useMemo(() => {
    const counts = new Map<string, number>();
    for (const s of scenarios) {
      counts.set(s.category, (counts.get(s.category) ?? 0) + 1);
    }
    const sorted = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12)
      .map(([name, count]) => ({ name, count }));
    return [{ name: "All", count: scenarios.length }, ...sorted];
  }, [scenarios]);

  const isVoiceOrChat = lob === "voice" || lob === "chat";

  useEffect(() => {
    const el = categoryScrollRef.current;
    const itemCount = isVoiceOrChat
      ? scenarios.length + 1
      : categoryEntries.length;
    if (!el || itemCount <= 1) return;

    let rafId = 0;
    let direction = 1;
    let pauseUntil = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;

      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll > 4 && !isCategoryPausedRef.current && now >= pauseUntil) {
        const next = el.scrollLeft + direction * dt * 0.035;
        if (next >= maxScroll) {
          el.scrollLeft = maxScroll;
          direction = -1;
          pauseUntil = now + 1500;
        } else if (next <= 0) {
          el.scrollLeft = 0;
          direction = 1;
          pauseUntil = now + 1500;
        } else {
          el.scrollLeft = next;
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [categoryEntries.length, scenarios.length, isVoiceOrChat]);

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-slate-50 font-sans text-slate-900 dark:bg-zinc-950 dark:text-zinc-100">
      <Sidebar
        lob={lob}
        scenarios={scenarios}
        activeCategory={activeCategory}
        activeScenarioId={getLastScenarioId()}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onSelectCategory={(cat) => setActiveCategory(cat)}
        onSelectScenario={(item) => sendMessage(item.scenario, item.id)}
      />

      <div className="flex min-w-0 flex-1 flex-col bg-gradient-to-b from-slate-50/70 via-white to-slate-50/50 dark:from-zinc-950 dark:via-zinc-950 dark:to-zinc-900/40">
        {/* Top Header */}
        <header className="flex items-center justify-between border-b border-slate-200/80 bg-white/85 px-4 py-3 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/85 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100 md:hidden"
              aria-label="Open sidebar"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="3" x2="21" y1="6" y2="6" />
                <line x1="3" x2="21" y1="12" y2="12" />
                <line x1="3" x2="21" y1="18" y2="18" />
              </svg>
            </button>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="truncate text-base font-semibold text-slate-900 dark:text-zinc-100">
                  {activeConversation?.title || "New Chat"}
                </h1>
                <span className="hidden items-center gap-1 rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-600 ring-1 ring-red-100 sm:inline-flex dark:bg-red-950/40 dark:text-red-400 dark:ring-red-900/40">
                  QMS AI
                </span>
              </div>
              <p className="text-sm text-slate-500 dark:text-zinc-400">
                Planet X Quality Management Assistant
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {messages.length > 0 && (
              <button
                type="button"
                onClick={handleClearCurrent}
                className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-2xs transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-red-900/50 dark:hover:bg-red-950/30 dark:hover:text-red-400"
              >
                Clear chat
              </button>
            )}
          </div>
        </header>

        {/* Horizontal SOP Categories / Voice & Chat 14 SOPs Strip */}
        {(isVoiceOrChat ? scenarios.length > 0 : categoryEntries.length > 1) && (
          <div className="border-b border-slate-200/80 bg-white/90 px-4 py-2.5 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/90 sm:px-6">
            <div
              ref={categoryScrollRef}
              onMouseEnter={() => {
                isCategoryPausedRef.current = true;
              }}
              onMouseLeave={() => {
                isCategoryPausedRef.current = false;
              }}
              onTouchStart={() => {
                isCategoryPausedRef.current = true;
              }}
              onTouchEnd={() => {
                isCategoryPausedRef.current = false;
              }}
              className="category-scroll flex items-center gap-1.5 overflow-x-auto pb-1.5"
            >
              {isVoiceOrChat ? (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory("All");
                      setSearchQuery("");
                    }}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                      activeCategory === "All"
                        ? "bg-gradient-to-r from-red-600 to-red-500 text-white shadow-sm shadow-red-600/25 ring-1 ring-red-400/40"
                        : "bg-slate-200/85 text-slate-800 ring-1 ring-slate-300 hover:bg-slate-300/80 hover:text-slate-950"
                    }`}
                  >
                    <span
                      className={
                        activeCategory === "All"
                          ? "text-white"
                          : getCategoryMeta("All").lightIconColor
                      }
                    >
                      {getCategoryMeta("All").icon("h-3.5 w-3.5")}
                    </span>
                    <span>All</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none tabular-nums ${
                        activeCategory === "All"
                          ? "bg-white/20 text-white"
                          : "bg-white text-slate-700 ring-1 ring-slate-300/80"
                      }`}
                    >
                      {scenarios.length}
                    </span>
                  </button>
                  {scenarios.map((s) => {
                    const meta = getCategoryMeta(s.category);
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => sendMessage(s.scenario, s.id)}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-slate-200/85 px-3 py-1.5 text-xs font-medium text-slate-800 ring-1 ring-slate-300 transition hover:bg-red-50 hover:text-red-700 hover:ring-red-300"
                      >
                        <span className={meta.lightIconColor}>
                          {meta.icon("h-3.5 w-3.5")}
                        </span>
                        <span>{s.scenario}</span>
                      </button>
                    );
                  })}
                </>
              ) : (
                categoryEntries.map(({ name, count }) => {
                  const isSelected = activeCategory === name;
                  const meta = getCategoryMeta(name);
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => {
                        setActiveCategory(name);
                        setSearchQuery("");
                      }}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                        isSelected
                          ? "bg-gradient-to-r from-red-600 to-red-500 text-white shadow-sm shadow-red-600/25 ring-1 ring-red-400/40"
                          : "bg-slate-200/85 text-slate-800 ring-1 ring-slate-300 hover:bg-slate-300/80 hover:text-slate-950"
                      }`}
                    >
                      <span
                        className={
                          isSelected ? "text-white" : meta.lightIconColor
                        }
                      >
                        {meta.icon("h-3.5 w-3.5")}
                      </span>
                      <span>{name}</span>
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none tabular-nums ${
                          isSelected
                            ? "bg-white/20 text-white"
                            : "bg-white text-slate-700 ring-1 ring-slate-300/80"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* Messages Area */}
        <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
          <div className="mx-auto flex h-full max-w-5xl flex-col">
            {messages.length === 0 ? (
              <div className="relative my-auto flex flex-col items-center py-8 text-center">
                {/* Ambient glow */}
                <div
                  className="pointer-events-none absolute top-4 h-36 w-72 rounded-full bg-red-500/10 blur-3xl"
                  aria-hidden="true"
                />

                <div className="relative mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-200/80 bg-white p-2.5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                  <Image
                    src={withBasePath("/dr-it-logo-transparent.png")}
                    alt="Planet X Logo"
                    width={48}
                    height={48}
                    className="h-full w-full object-contain"
                  />
                </div>

                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-red-200/80 bg-red-50/80 px-3 py-1 text-[11px] font-semibold tracking-wide text-red-600 uppercase dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-400">
                  Planet X · QMS Assistant
                </span>

                <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-zinc-100 sm:text-3xl">
                  How can I help you today?
                </h2>
                <p className="mt-2 max-w-lg text-sm text-slate-500 dark:text-zinc-400">
                  Enter any customer query or scenario below to get SOP
                  mandatory checks, advisor steps, and a{" "}
                  {lob === "voice"
                    ? "ready-to-use voice call script."
                    : lob === "chat"
                      ? "ready-to-send live chat response."
                      : "ready-to-copy email template."}
                </p>
              </div>
            ) : (
              <div className="space-y-5 pb-4">
                {messages.map((msg) => (
                  <ChatMessage
                    key={msg.id}
                    message={msg}
                    lob={lob}
                    onSelectScenario={(rel) =>
                      sendMessage(
                        rel.scenario,
                        rel.id,
                        undefined,
                        rel.subScenario,
                      )
                    }
                  />
                ))}
                {isGenerating && <TypingIndicator />}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>
        </main>

        <ChatInput
          value={input}
          selectedImage={selectedImage}
          isGenerating={isGenerating}
          onChange={setInput}
          onSelectImage={setSelectedImage}
          onSend={() => sendMessage()}
        />
      </div>
    </div>
  );
}
