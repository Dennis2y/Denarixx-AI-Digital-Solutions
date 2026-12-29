// Vercel entry point for the contact form. The validation and Resend delivery
// are shared with the Cloudflare Pages Function, so both hosts behave the same.
// The .js extension is required: Vercel runs this file as a native ES module.
import { deliverContact } from "../shared/contact-delivery.js";

export async function POST(request: Request): Promise<Response> {
  return deliverContact(request, {
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    RESEND_FROM_EMAIL: process.env.RESEND_FROM_EMAIL,
  });
}
