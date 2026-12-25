import { describe, it, expect } from "vitest";
import { normalizeLink } from "@/lib/nhy/site";
describe("NHY approved navigation", () => {
  it("sends former joint venture links to the Investments section", () => {
    expect(normalizeLink("/investments/joint-ventures")).toEqual({
      to: "/investments",
      hash: "joint-ventures",
    });
  });
  it("preserves the chosen partnership type", () => {
    expect(normalizeLink("/partnerships?type=beauty")).toEqual({
      to: "/partnerships",
      search: { type: "beauty" },
    });
  });
  it("keeps a catering form anchor on its own page", () => {
    expect(normalizeLink("/businesses/catering#enquiry")).toEqual({
      to: "/businesses/catering",
      hash: "enquiry",
    });
  });
});
