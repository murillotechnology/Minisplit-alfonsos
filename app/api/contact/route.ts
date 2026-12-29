import { siteStatus } from "@/config/status";

export async function POST(request: Request) {
  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url || siteStatus() !== "active")
    return new Response(null, { status: 503 });

  const data = await request.formData().catch(() => null);
  const field = (key: string) => {
    const value = data?.get(key);
    return typeof value === "string" ? value.trim() : "";
  };
  const name = field("name"), phone = field("phone"), message = field("message");
  if (!name || name.length > 100 || phone.length > 30 || phone.replace(/\D/g, "").length < 7 || !message || message.length > 1500)
    return new Response(null, { status: 400 });

  const result = await fetch(url, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, phone, message }), signal: AbortSignal.timeout(8000)
  }).catch(() => null);
  return new Response(null, { status: result?.ok ? 204 : 502 });
}
