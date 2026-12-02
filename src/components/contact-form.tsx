"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Mail, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { portfolioData } from "@/lib/data";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const { email, whatsapp } = portfolioData.contact;
  const [form, setForm] = useState({ name: "", email: "", message: "", company: "" });
  const [status, setStatus] = useState<Status>("idle");

  const mailto = `mailto:${email}?subject=${encodeURIComponent(
    `Portfolio message from ${form.name || "a visitor"}`
  )}&body=${encodeURIComponent(form.message)}`;
  const wa = `https://wa.me/${whatsapp}?text=${encodeURIComponent(
    form.message || "Hi Rishabh, I saw your portfolio and would like to connect."
  )}`;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      setForm({ name: "", email: "", message: "", company: "" });
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-10 text-center">
        <CheckCircle2 className="h-10 w-10 text-green-500" />
        <p className="font-semibold">Thank you! I got your message.</p>
        <p className="text-sm text-zinc-500">I will reply to your email soon.</p>
        <Button variant="outline" size="sm" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </div>
    );
  }

  const field =
    "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-zinc-900";

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <input
        required
        maxLength={100}
        placeholder="Your name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className={field}
      />
      <input
        required
        type="email"
        maxLength={200}
        placeholder="Your email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        className={field}
      />
      <textarea
        required
        minLength={5}
        maxLength={3000}
        rows={4}
        placeholder="Your message (job role, company, etc.)"
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        className={`${field} resize-none`}
      />
      {/* Honeypot — hidden from people, catches bots */}
      <input
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={form.company}
        onChange={(e) => setForm({ ...form, company: e.target.value })}
        className="hidden"
        name="company"
      />

      {status === "error" && (
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-700 dark:text-amber-300">
          The form is not working right now. Please contact me here:
          <div className="mt-2 flex flex-wrap gap-2">
            <a href={mailto} className="inline-flex items-center gap-1 font-semibold underline">
              <Mail className="h-3.5 w-3.5" /> Email
            </a>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold underline">
              <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
            </a>
          </div>
        </div>
      )}

      <Button type="submit" className="w-full bg-zinc-900 text-white hover:bg-zinc-700" disabled={status === "sending"}>
        {status === "sending" ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            <Send className="mr-2 h-4 w-4" /> Send Message
          </>
        )}
      </Button>
    </form>
  );
}
