"use client";

import { Sparkles } from "lucide-react";

export default function AskAITrigger({ className = "" }: { className?: string }) {
  return (
    <button
      onClick={() => window.dispatchEvent(new Event("open-ask-ai"))}
      className={className}
    >
      <Sparkles className="h-4 w-4" />
      Ask my AI about me
    </button>
  );
}
