import { deliverContact, type ContactEnv } from "../../shared/contact-delivery";

export const onRequestPost: PagesFunction<ContactEnv> = (context) =>
  deliverContact(context.request, context.env);

export const onRequest: PagesFunction<ContactEnv> = async (context) => {
  if (context.request.method !== "POST") {
    return new Response("Method Not Allowed", {
      status: 405,
      headers: {
        Allow: "POST",
        "Cache-Control": "no-store",
      },
    });
  }

  return onRequestPost(context);
};
