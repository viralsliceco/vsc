import Link from "next/link";
import { Button } from "@workspace/ui/components/button";
import { ArrowRight } from "lucide-react";

/* How-we-work steps + closing CTA, ported from the /brands page. */

const PROCESS = [
    {
        step: "01",
        title: "Strategy intensive",
        body: "We tear down your last 30 days of content and your top 3 competitors. Identify what's costing you reach and what would move the needle. End of week 1.",
    },
    {
        step: "02",
        title: "Creative slate",
        body: "We build a 30-day content slate: hooks, scripts, casting, edit direction. You approve a batch, we ship the batch.",
    },
    {
        step: "03",
        title: "Test, measure, double down",
        body: "We launch in test cohorts. The winners scale. The losers get killed and replaced. We don't fall in love with creative that isn't working.",
    },
];

const CTA_HREF =
    "/get-started?utm_source=home&utm_medium=cta&utm_campaign=process_close";

export default function ProcessClose() {
    return (
        <section className="bg-black py-20">
            <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <h2 className="font-anton mb-3 text-center text-4xl uppercase text-white md:text-5xl">
                    How we work
                </h2>
                <p className="mb-10 text-center text-zinc-400">
                    Three phases. No bloated retainers. No deliverables nobody
                    asked for.
                </p>
                <div className="mb-16 grid grid-cols-1 gap-4 md:grid-cols-3">
                    {PROCESS.map(({ step, title, body }) => (
                        <div
                            key={step}
                            className="min-w-0 rounded-2xl border border-border bg-zinc-950 p-6"
                        >
                            <div className="font-anton mb-2 text-3xl text-primary">
                                {step}
                            </div>
                            <h3 className="mb-2 font-bold text-white">
                                {title}
                            </h3>
                            <p className="text-sm text-zinc-400">{body}</p>
                        </div>
                    ))}
                </div>

                {/* Close */}
                <div className="mx-auto max-w-3xl text-center">
                    <h2 className="font-anton mb-4 text-4xl uppercase leading-[1.1] text-white md:text-5xl">
                        READY TO STOP POSTING AND{" "}
                        <span className="text-primary">START GROWING?</span>
                    </h2>
                    <p className="mb-8 text-lg text-zinc-300">
                        Book a free 15-minute strategy call. We&apos;ll tear
                        down a recent post of yours, tell you exactly what to
                        fix, and figure out whether working together makes
                        sense.
                    </p>
                    <Link href={CTA_HREF} prefetch>
                        <Button
                            size="lg"
                            className="cursor-pointer rounded-2xl px-10 py-6 text-base"
                        >
                            Get Your Free Teardown{" "}
                            <ArrowRight className="ml-1 h-4 w-4" />
                        </Button>
                    </Link>
                    <p className="mt-3 text-sm text-zinc-400">
                        Takes 2 minutes to apply · we reply within 24 hours ·
                        walk away with at least one idea you can use
                    </p>
                </div>
            </div>
        </section>
    );
}
