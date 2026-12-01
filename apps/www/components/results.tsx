import Link from "next/link";
import { Button } from "@workspace/ui/components/button";

/* Case-study numbers come from the Results Deck 2026 (platform dashboards)
   and MAD Detailing's Shopify attribution report (Aug 1 – Dec 1, 2026). */

interface Stat {
    value: string;
    label: string;
}

interface CaseStudy {
    name: string;
    niche: string;
    headline: string;
    headlineNote: string;
    stats: Stat[];
    outcome: string;
}

const BAND: Stat[] = [
    { value: "430M+", label: "Views across these 6 clients" },
    { value: "$460K+", label: "Tracked client sales" },
    { value: "9.03", label: "Best launch-concept ROAS" },
    { value: "97%+", label: "Of views earned organically" },
];

const CASE_STUDIES: CaseStudy[] = [
    {
        name: "MAD Detailing",
        niche: "Auto Detailing E-com · Paid Ads",
        headline: "$213.7K",
        headlineNote: "e-com sales in 4 months — up 846% on the prior period",
        stats: [
            { value: "$165K", label: "from Meta ads (+2,000%)" },
            { value: "4,411", label: "orders (+963%)" },
            { value: "3,344", label: "new customers from ads" },
        ],
        outcome:
            "Content-style ad creative built from their own proof videos — 9.03 ROAS on the launch concept, and paid social now drives 77% of store sales.",
    },
    {
        name: "The Color Countess",
        niche: "Beauty · Color Analysis",
        headline: "117M+",
        headlineNote: "cross-platform views in 12 months",
        stats: [
            { value: "$250.6K", label: "attributable revenue" },
            { value: "3.49", label: "ROAS" },
            { value: "98.5%", label: "organic views" },
        ],
        outcome:
            "Organic built the audience. Paid + TikTok turned it into $250K of tracked sales — +487% sales lift on the top campaign.",
    },
    {
        name: "Firepunk Diesel",
        niche: "Automotive · Diesel Performance",
        headline: "42.3M+",
        headlineNote: "cross-platform views in 10 months",
        stats: [
            { value: "7.52M", label: "unique viewers" },
            { value: "767K", label: "interactions" },
            { value: "96.9%", label: "organic views" },
        ],
        outcome:
            "A niche diesel shop in Plain City, Ohio turned into a national attention engine — views up 253% year over year.",
    },
    {
        name: "Mila Prager, RN",
        niche: "Men's Health Clinic",
        headline: "0 → 9,347",
        headlineNote: "followers in under 4 months — from a brand-new account",
        stats: [
            { value: "6.25M", label: "organic views" },
            { value: "100K", label: "profile visits" },
            { value: "16K", label: "booking-link taps" },
        ],
        outcome:
            "$0 in ads. Reels created discovery, profile demand, and booking intent for a local clinic.",
    },
    {
        name: "Joy Harrington",
        niche: "Wellness Brand",
        headline: "25.3M",
        headlineNote: "views in 90 days",
        stats: [
            { value: "470K", label: "interactions" },
            { value: "+4,214", label: "net followers / 90 days" },
            { value: "68.5M", label: "top Reel all-time" },
        ],
        outcome:
            "A repeatable Reels engine — 8 Reels over 7M views each, not one lucky spike.",
    },
    {
        name: "Kaseena Birnbaum",
        niche: "Marriage & Family Creator",
        headline: "238.8M",
        headlineNote: "views in 11 months",
        stats: [
            { value: "+34.5K", label: "followers / 90 days" },
            { value: "7M", label: "interactions" },
            { value: "99.7%", label: "organic IG views" },
        ],
        outcome:
            "19.4M views in the last 28 days alone (+100.5%) — one Reel brought 14.5K new followers.",
    },
];

const CTA_HREF =
    "/get-started?utm_source=home&utm_medium=cta&utm_campaign=case_studies";

function CaseCard({ study }: { study: CaseStudy }) {
    return (
        <div className="flex min-w-0 flex-col gap-3 rounded-2xl border border-border bg-zinc-950 p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <span className="font-bold text-text-primary">{study.name}</span>
                <span className="text-[0.68rem] uppercase tracking-widest text-text-secondary">
                    {study.niche}
                </span>
            </div>
            <div>
                <div className="font-anton text-4xl uppercase text-text-primary [font-variant-numeric:tabular-nums]">
                    {study.headline}
                </div>
                <div className="mt-1 text-sm text-text-secondary">
                    {study.headlineNote}
                </div>
            </div>
            <div className="grid grid-cols-3 gap-2 border-t border-border pt-3">
                {study.stats.map((s) => (
                    <div key={s.label} className="min-w-0">
                        <div className="text-sm font-bold text-text-primary [font-variant-numeric:tabular-nums]">
                            {s.value}
                        </div>
                        <div className="text-[0.62rem] uppercase tracking-wide text-text-secondary">
                            {s.label}
                        </div>
                    </div>
                ))}
            </div>
            <p className="mt-auto text-sm font-semibold text-primary">
                {study.outcome}
            </p>
        </div>
    );
}

export default function ResultsSection() {
    return (
        <section className="bg-black py-20">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <p className="mx-auto mb-10 max-w-xl text-center text-text-secondary">
                    Real clients, real dashboards. Six case studies, receipts
                    included.
                </p>

                {/* Aggregate stat band */}
                <div className="mb-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {BAND.map((s) => (
                        <div
                            key={s.label}
                            className="min-w-0 rounded-2xl border border-border bg-zinc-950 px-3 py-5 text-center"
                        >
                            <div className="font-anton text-3xl text-primary [font-variant-numeric:tabular-nums]">
                                {s.value}
                            </div>
                            <div className="mt-1 text-[0.68rem] uppercase tracking-widest text-text-secondary">
                                {s.label}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Case-study grid */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {CASE_STUDIES.map((study) => (
                        <CaseCard key={study.name} study={study} />
                    ))}

                    {/* Closing tile — alone on its last row, so center it */}
                    <div className="flex min-w-0 flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-zinc-950 p-6 text-center md:col-span-2 lg:col-span-1 lg:col-start-2">
                        <div className="font-anton text-3xl uppercase text-text-primary">
                            Your brand here.
                        </div>
                        <p className="text-sm text-text-secondary">
                            Every number above comes straight from platform
                            dashboards — we show the receipts on your strategy
                            call.
                        </p>
                        <Link href={CTA_HREF} prefetch>
                            <Button
                                size="lg"
                                className="cursor-pointer rounded-2xl"
                            >
                                Get Your Free Teardown
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Closing CTA */}
                <div className="mt-12 text-center">
                    <Link href={CTA_HREF} prefetch>
                        <Button
                            size="lg"
                            className="cursor-pointer rounded-2xl px-10 py-6 text-base"
                        >
                            Get Your Free Teardown
                        </Button>
                    </Link>
                    <p className="mt-3 text-sm text-text-secondary">
                        Free 15-minute strategy call · takes 2 minutes to apply
                        · we reply within 24 hours
                    </p>
                </div>
            </div>
        </section>
    );
}
