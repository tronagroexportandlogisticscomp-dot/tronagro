// import { prisma } from "@/lib/prisma";
// import { NextRequest } from "next/server";

// import { sendEmail } from "@/lib/mailer";

// function makeTrackingNumber() {
//   // Example: TRN-2026-AB12CD
//   const year = new Date().getFullYear();
//   const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
//   return `TRN-${year}-${rand}`;
// }

// export async function POST(req: NextRequest) {
//   const body = await req.json().catch(() => null);

//   const fullName = (body?.fullName ?? "").trim();
//   const email = (body?.email ?? "").trim();
//   const phone = (body?.phone ?? "").trim();
//   const country = (body?.country ?? "").trim();
//   const company = (body?.company ?? "").trim();
//   const message = (body?.message ?? "").trim();
//   const productSlug = (body?.productSlug ?? "").trim();
//   const quantity = (body?.quantity ?? "").trim();
//   const destination = (body?.destination ?? "").trim();

//   if (!fullName || !email) {
//     return Response.json(
//       { error: "Full name and email are required" },
//       { status: 400 }
//     );
//   }

//   // Try a few times to avoid rare unique collision
//   for (let i = 0; i < 5; i++) {
//     const trackingNumber = makeTrackingNumber();

//     try {
//       const quote = await prisma.quoteRequest.create({
//         data: {
//           trackingNumber,
//           fullName,
//           email,
//           phone: phone || null,
//           country: country || null,
//           company: company || null,
//           message: message || null,
//           productSlug: productSlug || null,
//           quantity: quantity || null,
//           destination: destination || null,
//         },
//       });

//       await sendEmail({

//         to: "sales@tronagro.com",
//         subject: "New Quote Request",
//         html: `
//         <h2>New Quote Request</h2>
//         <p><b>Tracking:</b> ${quote.trackingNumber}</p>
//         <p><b>Name:</b> ${quote.fullName}</p>
//         <p><b>Email:</b> ${quote.email}</p>
//         <p><b>Product:</b> ${quote.productSlug ?? "-"}</p>
//         <p><b>Quantity:</b> ${quote.quantity ?? "-"}</p>
//         <p><b>Destination:</b> ${quote.destination ?? "-"}</p>
//         `,
//       });

      

//       return Response.json({ ok: true, quote });

//     } catch (error) {
//       // If tracking collision happens, retry
//       console.error("Quote create retry:", error);
//     }
//   }

//   return Response.json(
//     { error: "Could not generate tracking number. Try again." },
//     { status: 500 }
//   );
// }

import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";
import { sendEmail } from "@/lib/mailer";

function makeTrackingNumber() {
  const year = new Date().getFullYear();
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `TRN-${year}-${rand}`;
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);

  const fullName = (body?.fullName ?? "").trim();
  const email = (body?.email ?? "").trim();
  const phone = (body?.phone ?? "").trim();
  const country = (body?.country ?? "").trim();
  const company = (body?.company ?? "").trim();
  const message = (body?.message ?? "").trim();
  const productSlug = (body?.productSlug ?? "").trim();
  const quantity = (body?.quantity ?? "").trim();
  const destination = (body?.destination ?? "").trim();

  if (!fullName || !email) {
    return Response.json(
      { error: "Full name and email are required" },
      { status: 400 }
    );
  }

  for (let i = 0; i < 5; i++) {
    const trackingNumber = makeTrackingNumber();

    try {
      const quote = await prisma.quoteRequest.create({
        data: {
          trackingNumber,
          fullName,
          email,
          phone: phone || null,
          country: country || null,
          company: company || null,
          message: message || null,
          productSlug: productSlug || null,
          quantity: quantity || null,
          destination: destination || null,
        },
      });

      /*
      Send email separately so quote creation never fails
      */
      try {
        await sendEmail({
          to: "info@tronagro.com",
          subject: "New Quote Request",
          html: `
          <h2>New Quote Request</h2>
          <p><b>Tracking:</b> ${quote.trackingNumber}</p>
          <p><b>Name:</b> ${quote.fullName}</p>
          <p><b>Email:</b> ${quote.email}</p>
          <p><b>Product:</b> ${quote.productSlug ?? "-"}</p>
          <p><b>Quantity:</b> ${quote.quantity ?? "-"}</p>
          <p><b>Destination:</b> ${quote.destination ?? "-"}</p>
          `,
        });
      } catch (emailError) {
        console.error("Admin email failed:", emailError);
      }

      return Response.json({ ok: true, quote });
    } catch (error) {
      console.error("Quote create retry:", error);
    }
  }

  return Response.json(
    { error: "Could not generate tracking number. Try again." },
    { status: 500 }
  );
}

