import { useState, type FormEvent } from "react";
import { LoaderCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Copy } from "@/i18n/ja";

const FIELDS = ["name", "email", "message"] as const;
type Field = (typeof FIELDS)[number];
const valid = (f: Field, v: string) => (f === "email" ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) : v !== "");

/** Handled by Netlify Forms: the form named "contact" is found at deploy time. */
export default function ContactForm({ t, lang }: { t: Copy["contact"]; lang: string }) {
  const [errors, setErrors] = useState<Field[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const wrong = FIELDS.filter((f) => !valid(f, String(data.get(f) ?? "").trim()));
    setErrors(wrong);
    if (wrong[0]) {
      form.querySelector<HTMLElement>(`[name=${wrong[0]}]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams([...data].map(([k, v]) => [k, String(v)])),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  const field = (f: Field) => ({
    id: f,
    name: f,
    "aria-invalid": errors.includes(f) || undefined,
    "aria-describedby": errors.includes(f) ? `${f}-error` : undefined,
    onChange: () => setErrors((all) => all.filter((x) => x !== f)),
  });
  const error = (f: Field) =>
    errors.includes(f) && (
      <p id={`${f}-error`} className="text-destructive font-bold">
        {t.errors[f]}
      </p>
    );

  return (
    <form name="contact" method="POST" data-netlify="true" netlify-honeypot="website" onSubmit={submit} noValidate className="space-y-5">
      <input type="hidden" name="form-name" value="contact" />
      <input type="hidden" name="language" value={lang} />
      <p className="hidden">
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <div className="space-y-1.5">
        <Label htmlFor="name">{t.name}</Label>
        <Input {...field("name")} autoComplete="name" />
        {error("name")}
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="email">{t.email}</Label>
        <Input {...field("email")} type="email" autoComplete="email" />
        {error("email")}
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="message">{t.message}</Label>
        <Textarea {...field("message")} />
        {error("message")}
      </div>
      <Button type="submit" disabled={status === "sending"}>
        {status === "sending" ? <LoaderCircle className="animate-spin" /> : <Send />}
        {status === "sending" ? t.sending : t.send}
      </Button>
      <p role="status" className="font-bold">
        {status === "sent" && t.sent}
        {status === "failed" && t.failed}
      </p>
    </form>
  );
}
