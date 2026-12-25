import { createServerFn } from "@tanstack/react-start";
import { enquirySchema } from "./enquiries";
export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => enquirySchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { notifyOwner } = await import("@lovable.dev/email-js");
    const { kind, consent, trap, ...fields } = data;
    const id = crypto.randomUUID();
    let error;
    if (kind === "contact") {
      const parsed = enquirySchema.parse(data);
      if (parsed.kind !== "contact") throw new Error("Invalid form");
      const { kind: k, consent: c, trap: t, ...row } = parsed;
      ({ error } = await supabaseAdmin.from("contact_submissions").insert({ id, ...row }));
    } else if (kind === "partnership") {
      const parsed = enquirySchema.parse(data);
      if (parsed.kind !== "partnership") throw new Error("Invalid form");
      const { kind: k, consent: c, trap: t, ...row } = parsed;
      ({ error } = await supabaseAdmin.from("partnership_submissions").insert({ id, ...row }));
    } else {
      const parsed = enquirySchema.parse(data);
      if (parsed.kind !== "catering") throw new Error("Invalid form");
      const { kind: k, consent: c, trap: t, ...row } = parsed;
      ({ error } = await supabaseAdmin.from("catering_submissions").insert({ id, ...row }));
    }
    if (error) {
      console.error("Enquiry save failed", error.code);
      return { ok: false };
    }
    if (!trap) {
      const result = await notifyOwner(
        {
          subject: `New NHY ${kind} enquiry`,
          text: Object.entries(fields)
            .map(([key, value]) => `${key.replaceAll("_", " ")}: ${value}`)
            .join("\n"),
          replyTo: data.email,
        },
        { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `nhy-${kind}-${id}` },
      );
      console.log("owner notification", JSON.stringify(result));
    }
    return { ok: true };
  });
