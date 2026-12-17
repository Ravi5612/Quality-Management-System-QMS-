"use client";

import Image from "next/image";
import { withBasePath } from "../types/chat";

export function TypingIndicator() {
  return (
    <div className="flex w-full items-start gap-3.5">
      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-1 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
        <Image
          src={withBasePath("/dr-it-logo-transparent.png")}
          alt="Planet X AI"
          width={24}
          height={24}
          className="h-full w-full object-contain"
        />
      </div>
      <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-4 py-3.5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
        <span className="h-2 w-2 animate-bounce rounded-full bg-red-500 [animation-delay:-0.3s]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-red-500 [animation-delay:-0.15s]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-red-500" />
      </div>
    </div>
  );
}
