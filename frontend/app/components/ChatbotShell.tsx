"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  CaseContext,
  Conversation,
  Message,
  SelectedImage,
  withBasePath,
} from "../types/chat";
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

function createEmptyConversation(): Conversation {
  return {
    id: crypto.randomUUID(),
    title: "New Chat",
    updatedAt: formatTime(),
    messages: [],
  };
}

const INITIAL_CONVERSATION: Conversation = {
  id: "initial-chat",
  title: "New Chat",
  updatedAt: "",
  messages: [],
};

export function ChatbotShell() {
  const [conversations, setConversations] = useState<Conversation[]>([
    INITIAL_CONVERSATION,
  ]);
  const [activeId, setActiveId] = useState<string>(INITIAL_CONVERSATION.id);
  const [input, setInput] = useState("");
  const [selectedImage, setSelectedImage] = useState<SelectedImage | null>(
    null,
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showCaseBar, setShowCaseBar] = useState(false);
  const [caseContext, setCaseContext] = useState<CaseContext>({
    customerName: "",
    orderId: "",
    productName: "",
    incidentId: "",
    agentName: "Mandeep",
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeConversation =
    conversations.find((c) => c.id === activeId) ?? conversations[0];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeConversation?.messages.length, isGenerating]);

  const handleNewChat = () => {
    const fresh = createEmptyConversation();
    setConversations((prev) => [fresh, ...prev]);
    setActiveId(fresh.id);
    setInput("");
  };

  const handleDeleteChat = (id: string) => {
    setConversations((prev) => {
      const filtered = prev.filter((c) => c.id !== id);
      if (filtered.length === 0) {
        const fresh = createEmptyConversation();
        setActiveId(fresh.id);
        return [fresh];
      }
      if (activeId === id) {
        setActiveId(filtered[0].id);
      }
      return filtered;
    });
  };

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
        sid !== "unmatched"
      ) {
        return sid;
      }
    }
    return undefined;
  };

  const fetchSopGuidance = async (
    text: string,
    image?: SelectedImage | null,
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

  const sendMessage = async (overrideText?: string) => {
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
      const sopResponse = await fetchSopGuidance(displayText, attachedImage);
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

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-slate-50 font-sans text-slate-900 dark:bg-zinc-950 dark:text-zinc-100">
      <Sidebar
        conversations={conversations}
        activeId={activeConversation?.id ?? ""}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onSelect={setActiveId}
        onNewChat={handleNewChat}
        onDelete={handleDeleteChat}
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
            <button
              type="button"
              onClick={() => setShowCaseBar((prev) => !prev)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-medium shadow-2xs transition ${showCaseBar
                ? "border-red-300 bg-red-50 text-red-700 dark:border-red-800 dark:bg-red-950/40 dark:text-red-300"
                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                }`}
            >
              {showCaseBar ? "Hide Case Details" : "Case Details"}
            </button>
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

        {/* Collapsible Case Details Bar */}
        {showCaseBar && (
          <div className="border-b border-slate-200/80 bg-slate-50/90 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900/70 sm:px-6">
            <div className="mx-auto grid max-w-5xl grid-cols-2 gap-2.5 sm:grid-cols-5">
              <input
                type="text"
                placeholder="Customer Name"
                value={caseContext.customerName}
                onChange={(e) =>
                  setCaseContext((p) => ({ ...p, customerName: e.target.value }))
                }
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-red-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
              />
              <input
                type="text"
                placeholder="Order ID"
                value={caseContext.orderId}
                onChange={(e) =>
                  setCaseContext((p) => ({ ...p, orderId: e.target.value }))
                }
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-red-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
              />
              <input
                type="text"
                placeholder="Product Name"
                value={caseContext.productName}
                onChange={(e) =>
                  setCaseContext((p) => ({ ...p, productName: e.target.value }))
                }
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-red-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
              />
              <input
                type="text"
                placeholder="Incident ID (IN...)"
                value={caseContext.incidentId}
                onChange={(e) =>
                  setCaseContext((p) => ({ ...p, incidentId: e.target.value }))
                }
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-red-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
              />
              <input
                type="text"
                placeholder="Advisor Name"
                value={caseContext.agentName}
                onChange={(e) =>
                  setCaseContext((p) => ({ ...p, agentName: e.target.value }))
                }
                className="col-span-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-red-500 focus:outline-none sm:col-span-1 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
              />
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
                  mandatory checks, advisor steps, and a ready-to-copy email
                  template.
                </p>
              </div>
            ) : (
              <div className="space-y-5 pb-4">
                {messages.map((msg) => (
                  <ChatMessage key={msg.id} message={msg} />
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
