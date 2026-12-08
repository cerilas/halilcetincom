"use client";

import { useState } from "react";
import { GlareButton } from "@/components/ui/glare-button";
import type { SiteContent } from "@/lib/types";

type ContactFormLabels = SiteContent["ui"]["contact"]["form"];

export function ContactForm({ formLabels }: { formLabels: ContactFormLabels }) {
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setStatus(res.ok ? "ok" : "err");
    if (res.ok) form.reset();
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-4 rounded-2xl border border-line bg-card p-6"
    >
      <Field
        name="name"
        label={formLabels.name}
        autoComplete="name"
        required
      />
      <Field
        name="phone"
        label={formLabels.phone}
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        required
      />
      <Field
        name="email"
        label={formLabels.email}
        type="email"
        inputMode="email"
        autoComplete="email"
      />
      <label className="block">
        <span className="text-xs tracking-wide text-muted">{formLabels.message}</span>
        <textarea
          name="message"
          required
          rows={5}
          className="mt-2 w-full rounded-xl border border-line bg-background px-4 py-3 text-sm outline-none focus:border-gold"
        />
      </label>
      <GlareButton
        type="submit"
        className="w-full bg-gold text-white font-bold dark:text-black dark:font-medium"
      >
        {formLabels.send}
      </GlareButton>
      {status === "ok" && (
        <p className="text-sm text-gold" role="status">
          {formLabels.success}
        </p>
      )}
      {status === "err" && (
        <p className="text-sm text-red-400" role="alert">
          {formLabels.error}
        </p>
      )}
    </form>
  );
}

function Field({
  name,
  label,
  type = "text",
  inputMode,
  autoComplete,
  required,
}: {
  name: string;
  label: string;
  type?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-xs tracking-wide text-muted">{label}</span>
      <input
        name={name}
        type={type}
        inputMode={inputMode}
        autoComplete={autoComplete}
        required={required}
        className="mt-2 w-full rounded-xl border border-line bg-background px-4 py-3 text-sm outline-none focus:border-gold"
      />
    </label>
  );
}
