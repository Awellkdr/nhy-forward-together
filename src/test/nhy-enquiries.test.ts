import { describe, it, expect } from "vitest";
import { enquirySchema } from "@/lib/nhy/enquiries";
const base = {
  name: "NHY Website Test",
  email: "nhy-test@example.com",
  message: "Website test enquiry",
  consent: true,
  trap: "",
};
describe("NHY enquiries", () => {
  it("accepts a complete contact enquiry", () => {
    expect(enquirySchema.safeParse({ ...base, kind: "contact", topic: "General" }).success).toBe(
      true,
    );
  });
  it("requires a valid email", () => {
    expect(
      enquirySchema.safeParse({ ...base, kind: "contact", topic: "General", email: "invalid" })
        .success,
    ).toBe(false);
  });
  it("requires privacy acknowledgement", () => {
    expect(
      enquirySchema.safeParse({ ...base, kind: "contact", topic: "General", consent: false })
        .success,
    ).toBe(false);
  });
  it("requires company and country for partnerships", () => {
    expect(
      enquirySchema.safeParse({
        ...base,
        kind: "partnership",
        partnership_type: "Beauty",
        organization: "",
        country: "",
      }).success,
    ).toBe(false);
  });
  it("accepts the approved partnership choices", () => {
    expect(
      enquirySchema.safeParse({
        ...base,
        kind: "partnership",
        partnership_type: "Joint venture",
        organization: "Test organization",
        country: "Ethiopia",
      }).success,
    ).toBe(true);
  });
  it("requires event date, venue and positive guest count for catering", () => {
    const catering = {
      ...base,
      kind: "catering",
      event_type: "Conference",
      preferred_date: "2027-01-10",
      venue: "Test venue",
      guest_count: 50,
    };
    expect(enquirySchema.safeParse(catering).success).toBe(true);
    expect(enquirySchema.safeParse({ ...catering, guest_count: 0 }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...catering, preferred_date: "" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...catering, venue: "" }).success).toBe(false);
  });
  it("rejects an unapproved topic", () => {
    expect(enquirySchema.safeParse({ ...base, kind: "contact", topic: "Unapproved" }).success).toBe(
      false,
    );
  });
});
