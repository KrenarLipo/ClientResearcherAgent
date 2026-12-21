// Sends transactional emails (account confirmation, password reset, plan
// reminders) through Gmail SMTP with an app password.
//
// Env: GMAIL_USER (e.g. aliceblade90@gmail.com) and GMAIL_APP_PASSWORD
// (Google Account → Security → 2-Step Verification → App passwords).
// Without them, emails are printed to the server log instead of being sent,
// so development works without a mailbox.
//
// Gmail allows roughly 500 emails a day; move to a sending service before
// volumes grow.

import "server-only";
import nodemailer, { type Transporter } from "nodemailer";
import { site } from "@/content/site";

type Mail = { to: string; subject: string; text: string; html?: string };

let transport: Transporter | undefined;

function getTransport() {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, ""); // Google shows it with spaces
  if (!user || !pass) return undefined;
  transport ??= nodemailer.createTransport({ service: "gmail", auth: { user, pass } });
  return transport;
}

export async function sendEmail(mail: Mail) {
  const t = getTransport();
  if (!t) {
    console.info(`[email not sent: GMAIL_USER/GMAIL_APP_PASSWORD missing]\nTo: ${mail.to}\nSubject: ${mail.subject}\n\n${mail.text}`);
    return;
  }
  await t.sendMail({ from: `"${site.name}" <${process.env.GMAIL_USER}>`, ...mail });
}

/** Very small HTML wrapper so emails look consistent. */
export function emailHtml(paragraphs: string[], button?: { label: string; url: string }) {
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const body = paragraphs.map((p) => `<p style="margin:0 0 16px;line-height:1.6">${esc(p)}</p>`).join("");
  const btn = button
    ? `<p style="margin:24px 0"><a href="${button.url}" style="background:#b4472a;color:#f5f1ea;padding:12px 22px;text-decoration:none;font-weight:600">${esc(button.label)}</a></p>`
    : "";
  return `<div style="font-family:Arial,sans-serif;color:#121110;max-width:560px">${body}${btn}<p style="margin-top:32px;color:#8a8178;font-size:13px">${site.name} · ${site.url}</p></div>`;
}
