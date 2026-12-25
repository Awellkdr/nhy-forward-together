import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  enquirySchema,
  topics,
  partnershipTypes,
  eventTypes,
  successMessages,
} from "@/lib/nhy/enquiries";
import { submitEnquiry } from "@/lib/nhy/enquiries.functions";
import { SiteLink } from "./link";
export function EnquiryForm({
  kind,
  initialTopic = "",
}: {
  kind: "contact" | "partnership" | "catering";
  initialTopic?: string;
}) {
  const options =
    kind === "contact" ? topics : kind === "partnership" ? partnershipTypes : eventTypes;
  const selected =
    options.find((o) => o.toLowerCase() === initialTopic.toLowerCase()) ??
    (
      {
        distribution: "Brand distribution",
        investment: "Strategic investment",
        "joint-venture": "Joint venture",
        "travel-retail": "Travel retail",
        institutional: "Institutional services",
      } as Record<string, string>
    )[initialTopic] ??
    "";
  const [choice, setChoice] = useState(selected);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);
  const save = useServerFn(submitEnquiry);
  const mutation = useMutation({ mutationFn: save });
  const choiceKey =
    kind === "contact" ? "topic" : kind === "partnership" ? "partnership_type" : "event_type";
  const field = (name: string, label: string, type = "text", required = false) => (
    <div className="form-field" key={name}>
      <label htmlFor={name}>
        {label}
        {required && " *"}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        maxLength={type === "url" ? 500 : 255}
        aria-invalid={!!errors[name]}
        aria-describedby={errors[name] ? `${name}-error` : undefined}
      />
      {errors[name] && (
        <span className="field-error" id={`${name}-error`}>
          {errors[name]}
        </span>
      )}
    </div>
  );
  if (success)
    return (
      <div className="form-success" role="status">
        <CheckCircle2 size={38} />
        <h3>Enquiry received.</h3>
        <p>{successMessages[kind]}</p>
        <button
          className="text-link"
          onClick={() => {
            setSuccess(false);
            mutation.reset();
          }}
        >
          Send another enquiry
        </button>
      </div>
    );
  return (
    <form
      className="enquiry-form"
      noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        if (mutation.isPending) return;
        const f = new FormData(e.currentTarget);
        const raw = {
          ...Object.fromEntries(f),
          kind,
          [choiceKey]: choice,
          consent: f.get("consent") === "on",
        };
        const parsed = enquirySchema.safeParse(raw);
        if (!parsed.success) {
          const next: Record<string, string> = {};
          for (const issue of parsed.error.issues) {
            next[String(issue.path[0])] = issue.message;
          }
          setErrors(next);
          return;
        }
        setErrors({});
        try {
          const result = await mutation.mutateAsync({ data: parsed.data });
          if (result.ok) setSuccess(true);
          else setErrors({ form: "We couldn’t send your message. Please try again." });
        } catch {
          setErrors({ form: "We couldn’t send your message. Please try again." });
        }
      }}
    >
      <div className="form-heading">
        <span className="section-label">Start a conversation</span>
        <h2>
          {kind === "catering"
            ? "Request a catering proposal"
            : kind === "partnership"
              ? "Let’s explore the opportunity."
              : "How can we help?"}
        </h2>
        <p>
          {kind === "partnership"
            ? "Tell us a little about your organization and the opportunity you would like to explore."
            : kind === "catering"
              ? "Share your event details. Our team will discuss suitable menu and service options."
              : "Your message will be directed to the relevant team."}
        </p>
      </div>
      <p className="draft-note">
        Preview enquiries only. The Privacy Policy is awaiting approval. Please do not include
        sensitive information.
      </p>
      <div className="form-grid">
        {field("name", kind === "catering" ? "Contact name" : "Full name", "text", true)}
        {field("email", kind === "partnership" ? "Work email" : "Email", "email", true)}
        {field(
          "organization",
          kind === "partnership" ? "Company / organization" : "Organization",
          "text",
          kind === "partnership",
        )}
        {kind === "partnership" ? (
          <>
            {field("country", "Country", "text", true)}
            {field("job_title", "Job title")}
            {field("website", "Website", "url")}
          </>
        ) : (
          field("phone", "Phone", "tel")
        )}
        <div className="form-field">
          <label id="choice-label">
            {kind === "catering"
              ? "Event type"
              : kind === "partnership"
                ? "Partnership type"
                : "Enquiry topic"}{" "}
            *
          </label>
          <Select value={choice} onValueChange={setChoice}>
            <SelectTrigger
              className="form-select"
              aria-labelledby="choice-label"
              aria-invalid={!!errors[choiceKey]}
            >
              <SelectValue placeholder="Please select" />
            </SelectTrigger>
            <SelectContent>
              {options.map((o) => (
                <SelectItem key={o} value={o}>
                  {o}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors[choiceKey] && <span className="field-error">{errors[choiceKey]}</span>}
        </div>
        {kind === "catering" && (
          <>
            {field("preferred_date", "Preferred date", "date", true)}
            {field("venue", "Venue / location", "text", true)}
            {field("guest_count", "Estimated guest count", "number", true)}
          </>
        )}
        <div className="form-field full">
          <label htmlFor="message">
            {kind === "catering"
              ? "Catering requirements"
              : kind === "partnership"
                ? "Tell us about your opportunity"
                : "Message"}{" "}
            *
          </label>
          <textarea
            name="message"
            id="message"
            rows={5}
            required
            maxLength={5000}
            aria-invalid={!!errors["message"]}
          />
          {errors["message"] && <span className="field-error">{errors["message"]}</span>}
        </div>
      </div>
      <div className="trap" aria-hidden="true">
        <label htmlFor="trap">Leave this field empty</label>
        <input id="trap" name="trap" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="consent">
        <input type="checkbox" name="consent" />
        <span>
          I have read the <SiteLink href="/privacy">Privacy Policy</SiteLink> and understand how my
          information will be used to respond to this enquiry.
        </span>
      </label>
      {errors["consent"] && <p className="field-error">{errors["consent"]}</p>}
      {errors["form"] && (
        <p role="alert" className="field-error">
          {errors["form"]}
        </p>
      )}
      <button className="button button-primary" type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? (
          <>
            <Loader2 size={18} className="spinner" />
            Sending your enquiry…
          </>
        ) : (
          <>
            {kind === "catering"
              ? "Request a Proposal"
              : kind === "partnership"
                ? "Submit Partnership Enquiry"
                : "Send Enquiry"}
            <ArrowUpRight size={18} />
          </>
        )}
      </button>
      <p className="required-note">
        * Required fields{kind === "catering" ? " · Submission does not confirm a booking." : ""}
      </p>
    </form>
  );
}
