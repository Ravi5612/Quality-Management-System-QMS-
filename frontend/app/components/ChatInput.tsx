"use client";

import { ChangeEvent, ClipboardEvent, KeyboardEvent, useRef } from "react";
import { SelectedImage } from "../types/chat";

interface ChatInputProps {
  value: string;
  selectedImage: SelectedImage | null;
  isGenerating: boolean;
  onChange: (value: string) => void;
  onSelectImage: (image: SelectedImage | null) => void;
  onSend: () => void;
}

function readFileAsSelectedImage(
  file: File,
  onDone: (img: SelectedImage) => void,
) {
  if (!file.type.startsWith("image/")) return;
  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = typeof reader.result === "string" ? reader.result : "";
    if (!dataUrl) return;
    const commaIndex = dataUrl.indexOf(",");
    const base64 = commaIndex >= 0 ? dataUrl.slice(commaIndex + 1) : dataUrl;
    onDone({
      dataUrl,
      base64,
      mimeType: file.type || "image/jpeg",
      name: file.name || "screenshot.png",
    });
  };
  reader.readAsDataURL(file);
}

export function ChatInput({
  value,
  selectedImage,
  isGenerating,
  onChange,
  onSelectImage,
  onSend,
}: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInput = (nextValue: string) => {
    onChange(nextValue);
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      readFileAsSelectedImage(file, onSelectImage);
    }
    e.target.value = "";
  };

  const handlePaste = (e: ClipboardEvent<HTMLTextAreaElement>) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of items) {
      if (item.type.startsWith("image/")) {
        const file = item.getAsFile();
        if (file) {
          e.preventDefault();
          readFileAsSelectedImage(file, onSelectImage);
          return;
        }
      }
    }
  };

  const hasContent = value.trim().length > 0 || Boolean(selectedImage);
  const canSend = hasContent && !isGenerating;

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (canSend) {
        onSend();
        if (textareaRef.current) {
          textareaRef.current.style.height = "auto";
        }
      }
    }
  };

  const handleSubmit = () => {
    if (!canSend) return;
    onSend();
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  return (
    <div className="border-t border-slate-200/80 bg-white/80 px-4 py-3.5 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="mx-auto max-w-5xl">
        {/* Selected Image Preview */}
        {selectedImage && (
          <div className="mb-2.5 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50/50 p-2 dark:border-red-900/50 dark:bg-red-950/20">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={selectedImage.dataUrl}
              alt={selectedImage.name}
              className="h-12 w-12 rounded-lg border border-slate-200 object-cover dark:border-zinc-700"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium text-slate-800 dark:text-zinc-200">
                {selectedImage.name}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400">
                Ready to read &amp; analyze with Gemini AI
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectImage(null)}
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-950 dark:hover:text-red-400"
              aria-label="Remove attached image"
            >
              <svg
                className="h-4 w-4"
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
        )}

        <div
          className={`flex items-end gap-2 rounded-2xl border bg-white p-2 shadow-sm transition dark:bg-zinc-900 ${
            hasContent
              ? "border-red-600 ring-2 ring-red-600/30 dark:border-red-500 dark:ring-red-500/30"
              : "border-red-400 ring-2 ring-red-500/15 focus-within:border-red-500 focus-within:ring-red-500/20 dark:border-red-500/70 dark:ring-red-500/15"
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isGenerating}
            title="Upload screenshot or photo"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-500 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-red-400"
            aria-label="Upload image"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
              <circle cx="9" cy="9" r="2" />
              <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
            </svg>
          </button>

          <textarea
            ref={textareaRef}
            rows={1}
            value={value}
            onChange={(e) => handleInput(e.target.value)}
            onKeyDown={handleKeyDown}
            onPaste={handlePaste}
            placeholder="Describe issue, paste customer email, or upload/paste screenshot..."
            className="max-h-40 flex-1 resize-none bg-transparent px-1.5 py-1.5 text-[15px] text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-zinc-100 dark:placeholder:text-zinc-500"
          />

          <button
            type="button"
            onClick={handleSubmit}
            disabled={!canSend}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white shadow-xs transition hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 dark:disabled:bg-zinc-800 dark:disabled:text-zinc-600"
            aria-label="Send message"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m22 2-7 20-4-9-9-4Z" />
              <path d="M22 2 11 13" />
            </svg>
          </button>
        </div>

        <p className="mt-2 text-center text-xs text-slate-400 dark:text-zinc-500">
          <kbd className="font-mono font-medium">Enter</kbd> to send ·{" "}
          <kbd className="font-mono font-medium">Shift + Enter</kbd> new line ·{" "}
          <kbd className="font-mono font-medium">Ctrl + V</kbd> or icon to
          attach screenshot
        </p>
      </div>
    </div>
  );
}
