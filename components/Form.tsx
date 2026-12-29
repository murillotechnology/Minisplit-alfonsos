"use client";

import { useState, type FormEvent } from "react";
import type { siteConfig } from "@/config/siteConfig";

type Props = { copy: typeof siteConfig.copy; email: string; webhook: boolean };

export default function Form({ copy: c, email, webhook }: Props) {
  const [state, setState] = useState<"pending" | "success" | "error" | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!webhook) {
      const body = Array.from(data.values()).join("\n");
      location.href = "mailto:" + email + "?subject=" + encodeURIComponent(c.contact) + "&body=" + encodeURIComponent(body);
      return;
    }
    setState("pending");
    try {
      const result = await fetch("/api/contact", { method: "POST", body: data });
      if (!result.ok) throw Error();
      form.reset();
      setState("success");
    } catch {
      setState("error");
    }
  }

  return <form onSubmit={submit} method="post" action="/api/contact" className="grid gap-4">
    <label>{c.name}<input required name="name" autoComplete="name" maxLength={100}/></label>
    <label>{c.phone}<input required name="phone" type="tel" autoComplete="tel" minLength={7} maxLength={30}/></label>
    <label>{c.message}<textarea required name="message" maxLength={1500} rows={3}/></label>
    <button className="btn bg-paper text-brand" disabled={state === "pending"}>{webhook ? c.send : c.email}</button>
    <p role="status">{state && c[state]}</p>
  </form>;
}
