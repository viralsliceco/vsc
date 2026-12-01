import { Target, Zap, BarChart3, Users } from "lucide-react";

/* Pain-point + deliverables sections, ported from the /brands page so the
   homepage sells before it routes. */

const PAINS = [
    "Posting consistently but engagement is flat",
    "One video pops, the next ten die — and nobody knows why",
    "No idea which content actually produced a lead or a sale",
];

const PILLARS = [
    {
        icon: Target,
        title: "Hook-first strategy",
        body: "We engineer the first 1.5 seconds of every video around a single job: stop the scroll. Everything downstream — narrative, edit, CTA — is built to keep the attention we just earned.",
    },
    {
        icon: Zap,
        title: "Production that ships",
        body: "Vertical-first content built for Reels, TikTok, Shorts, and Spark Ads. We don't deliver 4K cinematic masterpieces nobody watches. We deliver content that performs.",
    },
    {
        icon: BarChart3,
        title: "Performance, not posts",
        body: "Every post is tagged with the hook angle, the format, and the audience. We know which creative drove which lead, and the next batch is informed by the last batch — not your VP of marketing's gut feel.",
    },
    {
        icon: Users,
        title: "Creator network on tap",
        body: "We don't make you find creators. We have a vetted bench across niches — beauty, fitness, B2B SaaS, home services — ready to brief and ship within days, not months.",
    },
];

export default function GrowthPillars() {
    return (
        <section className="bg-black py-20">
            <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                {/* Pain points */}
                <div className="mx-auto mb-16 max-w-3xl text-center">
                    <h2 className="font-anton mb-6 text-4xl uppercase leading-[1.1] text-white md:text-5xl">
                        STILL POSTING AND{" "}
                        <span className="text-primary">PRAYING?</span>
                    </h2>
                    <ul className="mx-auto mb-6 inline-flex max-w-xl flex-col gap-3 text-left">
                        {PAINS.map((p) => (
                            <li
                                key={p}
                                className="flex items-start gap-3 text-zinc-300"
                            >
                                <span
                                    aria-hidden
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                                />
                                {p}
                            </li>
                        ))}
                    </ul>
                    <p className="text-lg text-zinc-300">
                        It&apos;s almost never the algorithm. It&apos;s the
                        hook, the cadence, and the measurement loop.{" "}
                        <span className="font-semibold text-white">
                            We fix all three.
                        </span>
                    </p>
                </div>

                {/* Deliverables */}
                <h3 className="font-anton mb-8 text-center text-2xl uppercase text-white md:text-3xl">
                    What you get when you work with us
                </h3>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {PILLARS.map(({ icon: Icon, title, body }) => (
                        <div
                            key={title}
                            className="min-w-0 rounded-2xl border border-border bg-zinc-950 p-6"
                        >
                            <Icon className="mb-3 h-6 w-6 text-primary" />
                            <h4 className="mb-2 font-bold text-white">
                                {title}
                            </h4>
                            <p className="text-sm text-zinc-400">{body}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
