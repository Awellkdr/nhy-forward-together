import { z } from "zod";
const required = z.string().trim().min(1, "Please complete this field.").max(200);
const optional = z.string().trim().max(200).default("");
export const topics = [
  "General",
  "Hospitality",
  "Catering",
  "Travel retail",
  "Beauty",
  "Healthcare",
  "Distribution",
  "Media",
  "Other",
];
export const partnershipTypes = [
  "Brand distribution",
  "Franchise opportunity",
  "Travel retail",
  "Hospitality",
  "Institutional services",
  "Beauty",
  "Healthcare",
  "Strategic investment",
  "Joint venture",
  "Other",
];
export const eventTypes = [
  "Corporate meeting",
  "Conference",
  "Institutional event",
  "Wedding",
  "Private celebration",
  "Bakery & pastry supply",
  "Other",
];
const base = {
  name: required,
  email: z.email("Please enter a valid email address.").max(255),
  message: z.string().trim().min(1, "Please complete this field.").max(5000),
  consent: z.literal(true, { error: "Please confirm that you have read the Privacy Policy." }),
  trap: optional,
};
export const contactSchema = z.object({
  ...base,
  kind: z.literal("contact"),
  phone: optional,
  organization: optional,
  topic: z.enum(topics),
});
export const partnershipSchema = z.object({
  ...base,
  kind: z.literal("partnership"),
  organization: required,
  country: required,
  job_title: optional,
  website: z.union([z.literal(""), z.url().max(500)]).default(""),
  partnership_type: z.enum(partnershipTypes),
});
export const cateringSchema = z.object({
  ...base,
  kind: z.literal("catering"),
  phone: optional,
  organization: optional,
  event_type: z.enum(eventTypes),
  preferred_date: z.iso.date("Please select a valid date."),
  venue: required,
  guest_count: z.coerce
    .number()
    .int()
    .positive("Please enter a guest count greater than zero.")
    .max(100000),
});
export const enquirySchema = z.discriminatedUnion("kind", [
  contactSchema,
  partnershipSchema,
  cateringSchema,
]);
export type Enquiry = z.infer<typeof enquirySchema>;
export const successMessages = {
  contact:
    "Thank you for contacting NHY. Your message has been received and will be directed to the relevant team.",
  partnership:
    "Thank you for contacting NHY. Your enquiry has been received and will be reviewed by our team.",
  catering:
    "Thank you for your enquiry. Our catering team will review the details and contact you to discuss your requirements. Submission does not confirm a booking.",
};
