import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

// Resend sandbox sender: works with no domain verification, but can only
// deliver to the email address that owns the RESEND_API_KEY account.
// Once a sending domain is verified on resend.com, switch FROM_EMAIL to
// something like "Veillance <contact@veillance-care.fr>".
const FROM_EMAIL = "Veillance <onboarding@resend.dev>";
const TO_EMAIL = "egarnault@gmail.com";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function sendEmail(subject: string, replyTo: string, rows: [string, string | undefined][]) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error(
      "RESEND_API_KEY n'est pas configurée sur le serveur. Ajoutez-la dans .dev.vars en local, ou dans les variables d'environnement de l'hébergeur en production.",
    );
  }

  const html = `
    <div style="font-family: sans-serif; font-size: 14px; color: #111;">
      <h2 style="margin-bottom: 16px;">${escapeHtml(subject)}</h2>
      <table cellpadding="6" style="border-collapse: collapse;">
        ${rows
          .filter(([, value]) => Boolean(value))
          .map(
            ([label, value]) =>
              `<tr><td style="font-weight: 600; vertical-align: top;">${escapeHtml(label)}</td><td>${escapeHtml(String(value)).replace(/\n/g, "<br/>")}</td></tr>`,
          )
          .join("")}
      </table>
    </div>
  `;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: FROM_EMAIL,
      to: [TO_EMAIL],
      reply_to: replyTo,
      subject,
      html,
    }),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Échec de l'envoi de l'email (Resend ${response.status}): ${body}`);
  }
}

const contactSchema = z.object({
  nom: z.string().min(1, "Le nom est requis"),
  email: z.string().email("E-mail invalide"),
  etablissement: z.string().optional(),
  telephone: z.string().optional(),
  message: z.string().min(1, "Le message est requis"),
});

export const submitContactForm = createServerFn({ method: "POST" })
  .validator(contactSchema)
  .handler(async ({ data }) => {
    await sendEmail(`Nouveau message de contact — ${data.nom}`, data.email, [
      ["Nom", data.nom],
      ["E-mail", data.email],
      ["Établissement", data.etablissement],
      ["Téléphone", data.telephone],
      ["Message", data.message],
    ]);
    return { success: true as const };
  });

const demoSchema = z.object({
  nom: z.string().min(1, "Le nom est requis"),
  fonction: z.string().optional(),
  email: z.string().email("E-mail invalide"),
  telephone: z.string().optional(),
  etablissement: z.string().min(1, "L'établissement est requis"),
  lits: z.string().optional(),
  message: z.string().optional(),
});

export const submitDemoRequest = createServerFn({ method: "POST" })
  .validator(demoSchema)
  .handler(async ({ data }) => {
    await sendEmail(`Demande de démonstration — ${data.etablissement}`, data.email, [
      ["Nom", data.nom],
      ["Fonction", data.fonction],
      ["E-mail", data.email],
      ["Téléphone", data.telephone],
      ["Établissement", data.etablissement],
      ["Nombre de lits", data.lits],
      ["Contexte du projet", data.message],
    ]);
    return { success: true as const };
  });
