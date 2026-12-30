// Dedicated landing page for the ecom-results paid campaign
// (Meta "Cold Acquisition | Ecom Results"). Message-matches the ad:
// an ecom client's December up 74% YoY, creative + ad management,
// book a call. Same single-focus pattern as /get-started: no nav,
// no distractions, straight into the lead form.

import type { Metadata } from "next";
import LeadForm from "@/components/lead-form/LeadForm";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Creative + Ad Management for Ecom Brands | Viral Slice Co.",
  description:
    "We build the creative and run the ads for ecom brands. One client's December: $155.8K in sales, up 74% year over year.",
  robots: { index: false, follow: false }, // Paid-traffic lander, same as /get-started.
  alternates: { canonical: "/ecom" },
};

// Every number here is verified from client dashboards (Dec 1–29, 2026
// Shopify YoY + the same account's Ads Manager). Change only with proof.
const STATS = [
  { value: "+74%", label: "Client December, YoY" },
  { value: "\u00bd", label: "The ad spend of last Dec" },
  { value: "2.4–4.5", label: "ROAS, every campaign" },
  { value: "85M+", label: "Monthly client views" },
];

const POINTS = [
  "For ecom brands ready to invest $2,500+/mo in marketing",
  "We build the creative and run Meta + TikTok — one team, one contract",
  "Book a call today and your account can be moving this week",
];

export default function EcomPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 py-10 md:py-14">
        <div className="flex justify-center mb-8 md:mb-12">
          <Image
            src="/brand/vsc-logo.svg"
            alt="Viral Slice Co."
            width={96}
            height={30}
            priority
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 max-w-6xl mx-auto items-start">
          {/* Pitch column */}
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full mb-5 border border-white/20 bg-white/5 backdrop-blur-md">
              <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
              <span className="text-white/90 text-[0.78rem]">
                Real client numbers &middot; Dec 1&ndash;29, year over year
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl tracking-tight font-anton leading-[0.95] mb-5">
              AN ECOM BRAND&apos;S DECEMBER,{" "}
              <span className="text-primary">UP 74%</span>.
            </h1>
            <p className="text-zinc-300 text-base md:text-lg mb-7 max-w-lg">
              Last December this store did $89.5K. This December: $155.8K.
              Same products, same prices, and half the ad spend of the year
              before. The change was the creative and who ran the ads. That
              was us.
            </p>

            {/* The anonymized Shopify year-over-year chart from the client
                dashboard — the same proof shown in the ad. */}
            <div className="rounded-xl overflow-hidden border border-primary/40 bg-zinc-950 mb-8">
              <Image
                src="/ecom-dec-yoy.png"
                alt="Shopify total sales, December year over year: $155,828.45, up 74%"
                width={1305}
                height={440}
                className="w-full h-auto"
              />
            </div>

            <div className="flex flex-wrap gap-10 mb-8 pb-8 border-b border-zinc-900">
              {STATS.map((s) => (
                <div key={s.label}>
                  <div className="text-3xl md:text-4xl font-anton text-primary leading-none mb-1.5">
                    {s.value}
                  </div>
                  <div className="text-[0.7rem] uppercase tracking-wider text-zinc-500">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            <ul className="space-y-3">
              {POINTS.map((p) => (
                <li key={p} className="flex items-start gap-3 text-zinc-200">
                  <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                    ✓
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Form column */}
          <div className="rounded-2xl border border-zinc-900 bg-zinc-950/40 p-6 md:p-8">
            <LeadForm />
            <p className="mt-4 text-xs text-zinc-500 text-center">
              Takes about 2 minutes. We respond within 24 hours.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
