import "server-only";
import { SITE } from "@/constants/site";
import { formatDateLong, formatTimeLabel } from "@/lib/utils";

interface EmailContent {
  subject: string;
  html: string;
  text: string;
}

export interface ReservationEmailData {
  reservationCode: string;
  fullName: string;
  email: string;
  phone: string;
  guests: number;
  date: Date;
  time: string;
  seating: "INDOOR" | "OUTDOOR";
  occasion?: string;
  specialRequests?: string;
}

export interface ContactEmailData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  submittedAt: Date;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function seatingLabel(seating: "INDOOR" | "OUTDOOR"): string {
  return seating === "INDOOR" ? "Indoor seating" : "Outdoor seating";
}

function layout(title: string, intro: string, body: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="margin:0;padding:0;background-color:#fbf7ef;font-family:Georgia,'Times New Roman',serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#fbf7ef;padding:32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">
        <tr>
          <td style="background:#072b21;background-image:linear-gradient(160deg,#0d5744,#072b21);border-radius:18px 18px 0 0;padding:40px 40px 32px;text-align:center;">
            <div style="font-size:40px;line-height:1;color:#ffffff;font-style:italic;">Caf&eacute; <span style="color:#d8bd86;">Wink</span></div>
            <div style="margin-top:12px;font-family:Arial,Helvetica,sans-serif;font-size:10px;letter-spacing:5px;text-transform:uppercase;color:rgba(255,255,255,0.66);">A story in every bite</div>
          </td>
        </tr>
        <tr>
          <td style="background:#ffffff;padding:40px;border-left:1px solid #e8dfc9;border-right:1px solid #e8dfc9;">
            <h1 style="margin:0;font-size:26px;line-height:1.2;color:#182421;font-weight:700;">${title}</h1>
            <p style="margin:16px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.7;color:#47554e;">${intro}</p>
            ${body}
          </td>
        </tr>
        <tr>
          <td style="background:#f5eddf;border-radius:0 0 18px 18px;border:1px solid #e8dfc9;border-top:0;padding:28px 40px;text-align:center;font-family:Arial,Helvetica,sans-serif;">
            <p style="margin:0;font-size:13px;line-height:1.7;color:#6b776f;">${SITE.address.full}</p>
            <p style="margin:8px 0 0;font-size:13px;color:#6b776f;">
              <a href="tel:${SITE.phone}" style="color:#0b6b53;text-decoration:none;font-weight:bold;">${SITE.phoneDisplay}</a>
              &nbsp;&middot;&nbsp;
              <a href="mailto:${SITE.email}" style="color:#0b6b53;text-decoration:none;font-weight:bold;">${SITE.email}</a>
            </p>
            <p style="margin:14px 0 0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#a8863f;">Open every day &middot; ${SITE.hours.label}</p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

function detailRows(rows: [string, string][]): string {
  const cells = rows
    .map(
      ([label, value]) => `
      <tr>
        <td style="padding:10px 0;border-bottom:1px dashed #e3d6bd;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#6b776f;vertical-align:top;width:42%;">${label}</td>
        <td style="padding:10px 0;border-bottom:1px dashed #e3d6bd;font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#182421;font-weight:bold;text-align:right;">${value}</td>
      </tr>`
    )
    .join("");
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:24px;">${cells}</table>`;
}

export function reservationCustomerEmail(data: ReservationEmailData): EmailContent {
  const dateLabel = formatDateLong(data.date);
  const timeLabel = formatTimeLabel(data.time);
  const rows: [string, string][] = [
    ["Reservation ID", escapeHtml(data.reservationCode)],
    ["Name", escapeHtml(data.fullName)],
    ["Date", escapeHtml(dateLabel)],
    ["Time", escapeHtml(timeLabel)],
    ["Guests", String(data.guests)],
    ["Seating", seatingLabel(data.seating)],
  ];
  if (data.occasion) rows.push(["Occasion", escapeHtml(data.occasion)]);

  const body = `
    ${detailRows(rows)}
    <div style="margin-top:28px;padding:18px 22px;background:#fbf7ef;border:1px dashed #c2a15c;border-radius:12px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.7;color:#47554e;">
      Plans changed? Call us at <a href="tel:${SITE.phone}" style="color:#0b6b53;font-weight:bold;text-decoration:none;">${SITE.phoneDisplay}</a> and quote your reservation ID — we'll take care of the rest.
    </div>
    <p style="margin:28px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.7;color:#47554e;">Thank you for choosing Caf&eacute; Wink. The lanterns will be lit, and your table will be waiting.</p>`;

  const text = [
    `Your table at Café Wink is booked!`,
    ``,
    `Reservation ID: ${data.reservationCode}`,
    `Name: ${data.fullName}`,
    `Date: ${dateLabel}`,
    `Time: ${timeLabel}`,
    `Guests: ${data.guests}`,
    `Seating: ${seatingLabel(data.seating)}`,
    data.occasion ? `Occasion: ${data.occasion}` : "",
    ``,
    `Plans changed? Call ${SITE.phoneDisplay} and quote your reservation ID.`,
    ``,
    `${SITE.address.full}`,
    `Open every day, ${SITE.hours.label}`,
  ]
    .filter(Boolean)
    .join("\n");

  return {
    subject: `You're booked, ${data.fullName.split(" ")[0]} — ${dateLabel} at ${timeLabel} · ${data.reservationCode}`,
    html: layout(
      "See you soon — you're booked!",
      `A table for <strong style="color:#0b6b53;">${data.guests}</strong> is reserved under your name. Here are your details:`,
      body
    ),
    text,
  };
}

export function reservationCafeEmail(data: ReservationEmailData): EmailContent {
  const dateLabel = formatDateLong(data.date);
  const timeLabel = formatTimeLabel(data.time);
  const rows: [string, string][] = [
    ["Reservation ID", escapeHtml(data.reservationCode)],
    ["Customer", escapeHtml(data.fullName)],
    ["Phone", escapeHtml(data.phone)],
    ["Email", escapeHtml(data.email)],
    ["Guests", String(data.guests)],
    ["Date", escapeHtml(dateLabel)],
    ["Time", escapeHtml(timeLabel)],
    ["Seating", seatingLabel(data.seating)],
    ["Occasion", data.occasion ? escapeHtml(data.occasion) : "—"],
  ];
  const notes = data.specialRequests
    ? `<div style="margin-top:24px;padding:18px 22px;background:#fbf7ef;border-left:4px solid #c2a15c;border-radius:8px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.7;color:#47554e;"><strong style="color:#182421;">Special requests:</strong><br>${escapeHtml(data.specialRequests)}</div>`
    : "";

  const text = [
    `New reservation ${data.reservationCode}`,
    ``,
    `Customer: ${data.fullName}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Guests: ${data.guests}`,
    `Date: ${dateLabel}`,
    `Time: ${timeLabel}`,
    `Seating: ${seatingLabel(data.seating)}`,
    `Occasion: ${data.occasion ?? "—"}`,
    data.specialRequests ? `Notes: ${data.specialRequests}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return {
    subject: `New reservation · ${dateLabel} ${timeLabel} · ${data.guests} guests · ${data.reservationCode}`,
    html: layout(
      "New reservation received",
      `A new booking just came in through the website.`,
      detailRows(rows) + notes
    ),
    text,
  };
}

export function contactCustomerEmail(data: ContactEmailData): EmailContent {
  const body = `
    <div style="margin-top:24px;padding:18px 22px;background:#fbf7ef;border-left:4px solid #0b6b53;border-radius:8px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.7;color:#47554e;">
      <strong style="color:#182421;">Your message — “${escapeHtml(data.subject)}”</strong><br>${escapeHtml(data.message)}
    </div>
    <p style="margin:28px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.7;color:#47554e;">We usually reply within a day. For same-day bookings, a quick call to <a href="tel:${SITE.phone}" style="color:#0b6b53;font-weight:bold;text-decoration:none;">${SITE.phoneDisplay}</a> is fastest.</p>`;

  const text = [
    `Thank you for writing to Café Wink — we've received your message.`,
    ``,
    `Subject: ${data.subject}`,
    `Message: ${data.message}`,
    ``,
    `We usually reply within a day. For same-day bookings, call ${SITE.phoneDisplay}.`,
  ].join("\n");

  return {
    subject: `We've got your note — Café Wink`,
    html: layout(
      "Thank you for writing to us",
      `Hello ${escapeHtml(data.name)}, your message has safely reached us. Here's a copy for your records:`,
      body
    ),
    text,
  };
}

export function contactCafeEmail(data: ContactEmailData): EmailContent {
  const submitted = data.submittedAt.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "full",
    timeStyle: "short",
  });
  const rows: [string, string][] = [
    ["Name", escapeHtml(data.name)],
    ["Email", escapeHtml(data.email)],
    ["Phone", data.phone ? escapeHtml(data.phone) : "—"],
    ["Subject", escapeHtml(data.subject)],
    ["Received", escapeHtml(submitted)],
  ];
  const body = `
    ${detailRows(rows)}
    <div style="margin-top:24px;padding:18px 22px;background:#fbf7ef;border-left:4px solid #c2a15c;border-radius:8px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.7;color:#47554e;">${escapeHtml(data.message)}</div>`;

  const text = [
    `New contact message`,
    ``,
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone ?? "—"}`,
    `Subject: ${data.subject}`,
    `Received: ${submitted}`,
    ``,
    data.message,
  ].join("\n");

  return {
    subject: `New message · ${data.subject} · from ${data.name}`,
    html: layout(
      "New message from the website",
      `Someone just wrote in via the contact form.`,
      body
    ),
    text,
  };
}

export function reservationStatusEmail(
  data: ReservationEmailData,
  status: "CONFIRMED" | "CANCELLED" | "REJECTED"
): EmailContent {
  const dateLabel = formatDateLong(data.date);
  const timeLabel = formatTimeLabel(data.time);
  const copy: Record<typeof status, { title: string; intro: string; subject: string }> = {
    CONFIRMED: {
      title: "Your reservation is confirmed",
      intro: `Wonderful news — your table is confirmed. We look forward to hosting you.`,
      subject: `Confirmed · ${dateLabel} at ${timeLabel} · ${data.reservationCode}`,
    },
    CANCELLED: {
      title: "Your reservation has been cancelled",
      intro: `Your reservation has been cancelled. If this wasn't expected, please call us at ${SITE.phoneDisplay}.`,
      subject: `Cancelled · ${data.reservationCode} — Café Wink`,
    },
    REJECTED: {
      title: "We couldn't confirm your reservation",
      intro: `We're so sorry — we couldn't accommodate this booking. Please call us at ${SITE.phoneDisplay} and we'll find you another slot.`,
      subject: `About your reservation ${data.reservationCode} — Café Wink`,
    },
  };
  const rows: [string, string][] = [
    ["Reservation ID", escapeHtml(data.reservationCode)],
    ["Date", escapeHtml(dateLabel)],
    ["Time", escapeHtml(timeLabel)],
    ["Guests", String(data.guests)],
  ];
  const text = [
    copy[status].title,
    ``,
    `Reservation ID: ${data.reservationCode}`,
    `Date: ${dateLabel}`,
    `Time: ${timeLabel}`,
    `Guests: ${data.guests}`,
  ].join("\n");

  return {
    subject: copy[status].subject,
    html: layout(copy[status].title, copy[status].intro, detailRows(rows)),
    text,
  };
}
