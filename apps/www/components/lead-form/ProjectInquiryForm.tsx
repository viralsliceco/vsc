// Mini inquiry form on /thanks/project (the under-$2,500 path).
// Asks what the visitor actually needs (website / ads / both / other) and
// POSTs to /api/project-inquiry, which emails the team. Name and email are
// prefilled from sessionStorage, stashed by LeadForm just before redirect.

"use client";

import { useEffect, useState } from "react";
import { Button } from "@workspace/ui/components/button";
import { Check, Loader2 } from "lucide-react";
import {
  projectInquirySchema,
  type ProjectInquiryInput,
  PROJECT_NEED_OPTIONS,
} from "@/lib/lead-types";
import { Label, FieldError, TextInput, Select, TextArea } from "./fields";

export const LEAD_CONTACT_STORAGE_KEY = "vsc-lead-contact";

type Errors = Partial<Record<keyof ProjectInquiryInput, string>>;

const EMPTY: ProjectInquiryInput = {
  fullName: "",
  email: "",
  businessName: "",
  need: "" as ProjectInquiryInput["need"],
  message: "",
};

export default function ProjectInquiryForm() {
  const [values, setValues] = useState<ProjectInquiryInput>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Prefill contact details from the lead form the visitor just completed.
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(LEAD_CONTACT_STORAGE_KEY);
      if (!raw) return;
      const stored = JSON.parse(raw) as Partial<ProjectInquiryInput>;
      setValues((prev) => ({
        ...prev,
        fullName: typeof stored.fullName === "string" ? stored.fullName : prev.fullName,
        email: typeof stored.email === "string" ? stored.email : prev.email,
        businessName:
          typeof stored.businessName === "string" ? stored.businessName : prev.businessName,
      }));
    } catch {
      // Prefill is best-effort; an empty form is fine.
    }
  }, []);

  function set<K extends keyof ProjectInquiryInput>(key: K, value: ProjectInquiryInput[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next: Errors = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitError(null);
    const result = projectInquirySchema.safeParse(values);
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors as Record<string, string[]>;
      const next: Errors = {};
      for (const k of Object.keys(fieldErrors)) {
        next[k as keyof ProjectInquiryInput] = fieldErrors[k]?.[0];
      }
      setErrors(next);
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/project-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        throw new Error(json.error || `Submission failed (${res.status})`);
      }
      setSubmitted(true);
    } catch (err) {
      console.error("[project-inquiry] submit failed", err);
      setSubmitError(
        "Something went wrong sending your message. Please try again, or email james@viralsliceco.com directly.",
      );
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-primary/30 bg-primary/10 p-8 text-center">
        <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/20 mb-4">
          <Check className="w-5 h-5 text-primary" />
        </div>
        <h2 className="text-xl font-semibold text-white mb-2">Got it.</h2>
        <p className="text-zinc-300 text-sm md:text-base">
          We&apos;ll look at what you need and reply by email within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div>
        <Label htmlFor="need" required>What do you need?</Label>
        <Select
          id="need"
          name="need"
          options={PROJECT_NEED_OPTIONS}
          value={values.need || ""}
          onChange={(e) => set("need", e.target.value as ProjectInquiryInput["need"])}
          error={errors.need}
        />
        <FieldError message={errors.need} />
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <Label htmlFor="pi-fullName" required>Name</Label>
          <TextInput
            id="pi-fullName"
            name="fullName"
            autoComplete="name"
            placeholder="Jane Smith"
            value={values.fullName}
            onChange={(e) => set("fullName", e.target.value)}
            error={errors.fullName}
          />
          <FieldError message={errors.fullName} />
        </div>
        <div>
          <Label htmlFor="pi-email" required>Email</Label>
          <TextInput
            id="pi-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="jane@yourcompany.com"
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            error={errors.email}
          />
          <FieldError message={errors.email} />
        </div>
      </div>
      <div>
        <Label htmlFor="pi-businessName">Business name (optional)</Label>
        <TextInput
          id="pi-businessName"
          name="businessName"
          autoComplete="organization"
          placeholder="Acme Co."
          value={values.businessName ?? ""}
          onChange={(e) => set("businessName", e.target.value)}
          error={errors.businessName}
        />
        <FieldError message={errors.businessName} />
      </div>
      <div>
        <Label htmlFor="pi-message">Anything we should know? (optional)</Label>
        <TextArea
          id="pi-message"
          name="message"
          placeholder="What you have now, what you want it to do, rough timing…"
          value={values.message ?? ""}
          onChange={(e) => set("message", e.target.value)}
          error={errors.message}
        />
        <FieldError message={errors.message} />
      </div>

      {submitError && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {submitError}
        </div>
      )}

      <Button type="submit" size="lg" disabled={submitting} className="rounded-2xl w-full sm:w-auto">
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 mr-1 animate-spin" /> Sending…
          </>
        ) : (
          <>
            Send it over <Check className="w-4 h-4 ml-1" />
          </>
        )}
      </Button>
    </form>
  );
}
