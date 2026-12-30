import { z } from "zod";

// Single source of truth for form values, options, and validation.
// Used by both the client form and the /api/lead route.

export const INDUSTRY_OPTIONS = [
  "E-commerce",
  "SaaS / Software",
  "Local services",
  "Agency / Consulting",
  "Real estate",
  "Coaching / Info products",
  "Healthcare / Wellness",
  "Other",
] as const;

export const MONTHLY_REVENUE_OPTIONS = [
  "Under $10k / mo",
  "$10k – $50k / mo",
  "$50k – $250k / mo",
  "$250k – $1M / mo",
  "$1M+ / mo",
  "Pre-revenue",
] as const;

// $2,500/mo is the minimum engagement. "Under $2,500" and "Not sure yet"
// are the disqualifying answers: they route to /thanks/project (scoped
// project inquiry, no booking calendar) and suppress the QualifiedLead
// Meta event. Keeping "Not sure yet" stops unsure visitors from falsely
// picking a qualified tier just to continue.
export const MARKETING_BUDGET_OPTIONS = [
  "Under $2,500 / mo",
  "$2,500 – $5,000 / mo",
  "$5,000 – $15,000 / mo",
  "$15,000+ / mo",
  "Not sure yet",
] as const;

export function isQualifiedBudget(
  budget: (typeof MARKETING_BUDGET_OPTIONS)[number],
): boolean {
  return budget !== "Under $2,500 / mo" && budget !== "Not sure yet";
}

// Enterprise override: a business doing $1M+/mo that answers "Not sure
// yet" on budget is scoping agencies, not under the floor (a real
// enterprise inquiry reached the scoped-project page this way in Dec
// 2026). An explicit "Under $2,500 / mo" answer is a conscious budget
// statement, so the override never applies to it.
export function isQualifiedLead(lead: {
  marketingBudget: (typeof MARKETING_BUDGET_OPTIONS)[number];
  monthlyRevenue: (typeof MONTHLY_REVENUE_OPTIONS)[number];
}): boolean {
  if (isQualifiedBudget(lead.marketingBudget)) return true;
  return (
    lead.marketingBudget === "Not sure yet" &&
    lead.monthlyRevenue === "$1M+ / mo"
  );
}

// Scoped-project inquiry (the under-floor path on /thanks/project).
export const PROJECT_NEED_OPTIONS = [
  "A website (new build or redesign)",
  "Paid ads management (Meta or Google)",
  "A website and ads",
  "Something else / not sure",
] as const;

export const projectInquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your name"),
  email: z.string().trim().email("Please enter a valid email"),
  businessName: z.string().trim().max(200).optional().or(z.literal("")),
  need: z.enum(PROJECT_NEED_OPTIONS),
  message: z.string().max(2000).optional().or(z.literal("")),
});

export type ProjectInquiryInput = z.infer<typeof projectInquirySchema>;

export const PRIMARY_GOAL_OPTIONS = [
  "More qualified leads",
  "More sales / revenue",
  "Brand awareness",
  "Launch a new product or offer",
  "Scale ad spend profitably",
  "Other",
] as const;

export const TIMELINE_OPTIONS = [
  "ASAP — ready to start now",
  "Within the next 30 days",
  "1 – 3 months",
  "3+ months",
  "Just exploring",
] as const;

// Strict schema — these names must stay in sync with the Apps Script columns
// and the Resend email template in lib/server/email.ts.
export const leadSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name"),
  email: z.string().trim().email("Please enter a valid email"),
  phone: z.string().trim().min(6, "Please enter a valid phone number"),
  businessName: z.string().trim().min(2, "Please enter your business name"),
  website: z.string().trim().max(200).optional().or(z.literal("")),

  industry: z.enum(INDUSTRY_OPTIONS),
  monthlyRevenue: z.enum(MONTHLY_REVENUE_OPTIONS),
  marketingBudget: z.enum(MARKETING_BUDGET_OPTIONS),

  primaryGoal: z.enum(PRIMARY_GOAL_OPTIONS),
  timeline: z.enum(TIMELINE_OPTIONS),
  notes: z.string().max(2000).optional().or(z.literal("")),

  // Attribution — captured silently from URL / referrer
  utm_source: z.string().max(200).optional().or(z.literal("")),
  utm_medium: z.string().max(200).optional().or(z.literal("")),
  utm_campaign: z.string().max(200).optional().or(z.literal("")),
  utm_term: z.string().max(200).optional().or(z.literal("")),
  utm_content: z.string().max(200).optional().or(z.literal("")),
  fbclid: z.string().max(500).optional().or(z.literal("")),
  gclid: z.string().max(500).optional().or(z.literal("")),
  referrer: z.string().max(500).optional().or(z.literal("")),
  landingPage: z.string().max(500).optional().or(z.literal("")),
});

export type LeadInput = z.infer<typeof leadSchema>;
