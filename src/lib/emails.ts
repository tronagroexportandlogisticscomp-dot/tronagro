// import { Resend } from "resend";

// const resend = new Resend(process.env.RESEND_API_KEY);

// /*
// Admin notification when a new quote is submitted
// */
// export async function sendAdminNotification(data: {
//   trackingNumber: string;
//   productSlug: string | null;
//   fullName: string;
//   email: string;
//   company?: string;
//   quantity?: string;
//   destination?: string;
// }) {
//   await resend.emails.send({
//     from: "Tronagro <no-reply@tronagro.com>",
//     to: ["sales@tronagro.com"],
//     subject: "New Quote Request",
//     html: `
//       <h2>New Quote Request</h2>
//       <p><b>Tracking:</b> ${data.trackingNumber}</p>
//       <p><b>Product:</b> ${data.productSlug ?? "-"}</p>
//       <p><b>Name:</b> ${data.fullName}</p>
//       <p><b>Email:</b> ${data.email}</p>
//       <p><b>Company:</b> ${data.company ?? "-"}</p>
//       <p><b>Quantity:</b> ${data.quantity ?? "-"}</p>
//       <p><b>Destination:</b> ${data.destination ?? "-"}</p>
//     `,
//   });
// }

// /*
// Buyer notification when admin updates quote status
// */
// export async function sendBuyerStatusUpdate(data: {
//   email: string;
//   fullName: string;
//   trackingNumber: string;
//   status: "PENDING" | "APPROVED" | "REJECTED";
//   adminNote?: string | null;
//   productSlug?: string | null;
// }) {
//   await resend.emails.send({
//     from: "Tronagro <no-reply@tronagro.com>",
//     to: [data.email],
//     subject: `Your Tronagro Quote Update: ${data.status}`,
//     html: `
//       <h2>Quote Status Update</h2>
//       <p>Hello ${data.fullName},</p>
//       <p>Your quote request has been updated.</p>

//       <p><b>Tracking Number:</b> ${data.trackingNumber}</p>
//       <p><b>Status:</b> ${data.status}</p>
//       <p><b>Product:</b> ${data.productSlug ?? "-"}</p>
//       <p><b>Admin Note:</b> ${data.adminNote ?? "-"}</p>

//       <p>You can track your request any time using your tracking number.</p>
//     `,
//   });
// }

import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY;
const resend = resendApiKey ? new Resend(resendApiKey) : null;

export async function sendAdminNotification(data: {
  trackingNumber: string;
  productSlug: string | null;
  fullName: string;
  email: string;
  company?: string;
  quantity?: string;
  destination?: string;
}) {
  if (!resend) {
    console.warn("RESEND_API_KEY is missing. Admin email not sent.");
    return;
  }

  await resend.emails.send({
    from: "Tronagro <no-reply@tronagro.com>",
    to: ["sales@tronagro.com"],
    subject: "New Quote Request",
    html: `
      <h2>New Quote Request</h2>
      <p><b>Tracking:</b> ${data.trackingNumber}</p>
      <p><b>Product:</b> ${data.productSlug ?? "-"}</p>
      <p><b>Name:</b> ${data.fullName}</p>
      <p><b>Email:</b> ${data.email}</p>
      <p><b>Company:</b> ${data.company ?? "-"}</p>
      <p><b>Quantity:</b> ${data.quantity ?? "-"}</p>
      <p><b>Destination:</b> ${data.destination ?? "-"}</p>
    `,
  });
}

export async function sendBuyerStatusUpdate(data: {
  email: string;
  fullName: string;
  trackingNumber: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  adminNote?: string | null;
  productSlug?: string | null;
}) {
  if (!resend) {
    console.warn("RESEND_API_KEY is missing. Buyer email not sent.");
    return;
  }

  await resend.emails.send({
    from: "Tronagro <no-reply@tronagro.com>",
    to: [data.email],
    subject: `Your Tronagro Quote Update: ${data.status}`,
    html: `
      <h2>Quote Status Update</h2>
      <p>Hello ${data.fullName},</p>
      <p>Your quote request has been updated.</p>

      <p><b>Tracking Number:</b> ${data.trackingNumber}</p>
      <p><b>Status:</b> ${data.status}</p>
      <p><b>Product:</b> ${data.productSlug ?? "-"}</p>
      <p><b>Admin Note:</b> ${data.adminNote ?? "-"}</p>

      <p>You can track your request any time using your tracking number.</p>
    `,
  });
}