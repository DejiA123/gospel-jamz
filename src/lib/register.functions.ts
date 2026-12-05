import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";
import { EVENT } from "@/lib/event";

const ADMIN_EMAIL = "youths.powerhouse@gmail.com";
const FROM = "TPH Creatives <noreply@tphcreatives.com>";
const GATEWAY_URL = "https://connector-gateway.lovable.dev/resend";

const inputSchema = z.object({
  full_name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(40).nullable().optional(),
  group_name: z.string().trim().max(120).nullable().optional(),
  heard_from: z.string().trim().max(120).nullable().optional(),
  notes: z.string().trim().max(1000).nullable().optional(),
  days_attending: z.array(z.string().trim().max(40)).min(1).max(10),
});

type RegistrationInput = z.infer<typeof inputSchema>;

const esc = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

async function sendEmail(to: string, subject: string, html: string) {
  const lovableKey = process.env["LOVABLE_API_KEY"];
  const resendKey = process.env["RESEND_API_KEY"];
  if (!resendKey) {
    console.error("[register] Missing email credentials (RESEND_API_KEY)");
    return;
  }

  // On Lovable hosting the Resend key is a gateway connection key; on any other
  // host (e.g. Vercel) it is a normal Resend API key used directly.
  const useGateway = Boolean(lovableKey);
  const endpoint = useGateway ? `${GATEWAY_URL}/emails` : "https://api.resend.com/emails";
  const headers: Record<string, string> = useGateway
    ? {
        "Content-Type": "application/json",
        Authorization: `Bearer ${lovableKey}`,
        "X-Connection-Api-Key": resendKey,
      }
    : {
        "Content-Type": "application/json",
        Authorization: `Bearer ${resendKey}`,
      };

  const response = await fetch(endpoint, {
    method: "POST",
    headers,
    body: JSON.stringify({ from: FROM, to: [to], subject, html }),
  });
  if (!response.ok) {
    const body = await response.text();
    console.error(`[register] Email send failed [${response.status}]: ${body}`);
  }
}

const shell = (inner: string) => `
<div style="margin:0;padding:32px 16px;background:#2a070c;font-family:Arial,Helvetica,sans-serif;">
  <div style="max-width:560px;margin:0 auto;background:#4a0d14;border:1px solid #7a2a2f;border-radius:20px;padding:32px;">
    <p style="margin:0 0 24px;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#f3cf6b;">
      ${EVENT.name} &middot; ${esc(EVENT.tagline)}
    </p>
    ${inner}
    <p style="margin:32px 0 0;padding-top:20px;border-top:1px solid #7a2a2f;font-size:12px;color:#d9a9a9;">
      ${EVENT.time} &middot; ${EVENT.weekday} ${EVENT.dateLabel} &middot; The Power House Int&rsquo;l (${EVENT.eircode})
    </p>
  </div>
</div>`;

function registrantHtml(d: RegistrationInput) {
  return shell(`
    <img src="https://gospel-jamz.lovable.app${EVENT.flyer}" alt="${EVENT.name} flyer" width="496" style="display:block;width:100%;max-width:496px;border-radius:14px;margin:0 0 24px;" />
    <h1 style="margin:0 0 16px;font-size:26px;color:#ffffff;">You&rsquo;re registered, ${esc(d.full_name)}!</h1>
    <p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#f1d9d9;">
      You&rsquo;re on the list for ${EVENT.name}, ${esc(EVENT.tagline.toLowerCase())}.
    </p>
    <p style="margin:0 0 20px;font-size:15px;line-height:1.8;color:#ffffff;">
      <strong>When:</strong> ${EVENT.weekday} ${EVENT.dateLabel}, ${EVENT.time}<br />
      <strong>Where:</strong> The Power House Int&rsquo;l, ${EVENT.eircode}
    </p>
    <p style="margin:0;font-size:14px;line-height:1.6;color:#f1d9d9;">
      Bring a friend and come ready for a festive evening. See you there!
    </p>
  `);
}

function adminHtml(d: RegistrationInput) {
  const row = (label: string, value: string) =>
    `<tr><td style="padding:6px 12px 6px 0;font-size:13px;color:#d9a9a9;">${label}</td>
     <td style="padding:6px 0;font-size:13px;color:#ffffff;">${esc(value)}</td></tr>`;
  return shell(`
    <h1 style="margin:0 0 16px;font-size:24px;color:#ffffff;">New ${EVENT.name} registration</h1>
    <table style="width:100%;border-collapse:collapse;">
      ${row("Name", d.full_name)}
      ${row("Email", d.email)}
      ${row("Phone", d.phone || "—")}
      ${row("Event", d.days_attending.join(", "))}
      ${row("Church / group", d.group_name || "—")}
      ${row("Heard from", d.heard_from || "—")}
      ${row("Notes", d.notes || "—")}
    </table>
    <p style="margin:24px 0 0;font-size:13px;color:#f1d9d9;">
      View everyone and download the Excel file on the organiser desk.
    </p>
  `);
}

export const submitRegistration = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => inputSchema.parse(data))
  .handler(async ({ data }) => {
    // On hosts where only build-time VITE_* values exist (e.g. Vercel), fall back to those.
    const url = process.env["SUPABASE_URL"] || import.meta.env["VITE_SUPABASE_URL"];
    const key =
      process.env["SUPABASE_PUBLISHABLE_KEY"] || import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"];
    if (!url || !key) {
      console.error("[register] Missing database configuration on this host");
      throw new Error("Registration is temporarily unavailable. Please try again later.");
    }
    const supabase = createClient<Database>(url, key, {
      auth: { persistSession: false },
      global: {
        fetch: (input, init) => {
          const h = new Headers(init?.headers);
          if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) {
            h.delete("Authorization");
          }
          h.set("apikey", key);
          return fetch(input, { ...init, headers: h });
        },
      },
    });

    const { error } = await supabase.from("registrations").insert({
      full_name: data.full_name,
      email: data.email,
      phone: data.phone || null,
      group_name: data.group_name || null,
      heard_from: data.heard_from || null,
      notes: data.notes || null,
      days_attending: data.days_attending,
    });
    if (error) throw new Error(error.message);

    await Promise.all([
      sendEmail(data.email, `You're in! ${EVENT.name}, ${EVENT.dateLabel}`, registrantHtml(data)),
      sendEmail(ADMIN_EMAIL, `New ${EVENT.name} registration — ${data.full_name}`, adminHtml(data)),
    ]);

    return { ok: true };
  });
