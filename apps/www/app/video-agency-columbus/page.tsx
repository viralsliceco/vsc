import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@workspace/ui/components/button";
import { ArrowRight, Lightbulb, PenLine, Clapperboard, Scissors, BarChart3 } from "lucide-react";

export const metadata: Metadata = {
  title: "Columbus Video Marketing Agency",
  description:
    "Looking for a video marketing agency in Columbus? Viral Slice Co. creates short-form video that sells — strategy, filming, editing and posting, all in-house in central Ohio. Free 15-minute teardown.",
  alternates: { canonical: "https://viralsliceco.com/video-agency-columbus" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What does a short-form video agency do that a video production company doesn't?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A production company delivers a video file. Viral Slice Co. delivers the whole system: content strategy, scripting, filming, editing, the posting schedule, and a monthly report on what the content earned.",
      },
    },
    {
      "@type": "Question",
      "name": "Does Viral Slice Co. only work with Columbus businesses?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Viral Slice Co. is based in the Columbus, Ohio area and films locally, but works with brands across the United States through a remote production system.",
      },
    },
    {
      "@type": "Question",
      "name": "What platforms does Viral Slice Co. cover?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "TikTok, Instagram Reels, YouTube Shorts, and paid amplification on Meta and TikTok ads once a video proves itself organically.",
      },
    },
  ],
};

const WHAT_WE_DO = [
  {
    icon: Lightbulb,
    title: "Strategy",
    body: "We find what your customers actually search and watch, then build a content plan around it. No posting and praying.",
  },
  {
    icon: PenLine,
    title: "Scripting",
    body: "Hooks, scripts and CTAs written to sell, not just to trend.",
  },
  {
    icon: Clapperboard,
    title: "Production",
    body: "We film on-location in Columbus and beyond, or work from footage you already have.",
  },
  {
    icon: Scissors,
    title: "Editing",
    body: "Captions, B-roll, platform-native cuts. Built for the first three seconds.",
  },
  {
    icon: BarChart3,
    title: "Posting & reporting",
    body: "We schedule, manage and report every month, so you see what the content produced — in views and in revenue.",
  },
];

const RESULTS = [
  {
    stat: "$37K → $130K",
    body: "One client turned $37K of ad spend into $130K in tracked sales — $3.49 back for every dollar in.",
  },
  {
    stat: "0 → 6.25M views",
    body: "We took a brand-new account from zero to 6.25 million organic views in 90 days, with no ad spend at all.",
  },
  {
    stat: "85M+ monthly views",
    body: "Across every account we manage, our clients' content earns 85M+ views a month.",
  },
  {
    stat: "$1.1M on YouTube",
    body: "Our founder built his own channel past $1.1M in lifetime revenue before ever selling the service. We run the same system for clients.",
  },
];

const FAQS = [
  {
    q: "What does a short-form video agency do that a video production company doesn't?",
    a: "A production company delivers a video file. We deliver the whole system: what to make, the script, the filming, the edit, the posting schedule, and the monthly report on what it earned you.",
  },
  {
    q: "How much does it cost?",
    a: "It depends on volume and whether we're filming or editing footage you provide. The free teardown is where we scope it — 15 minutes, no pitch.",
  },
  {
    q: "Do you only work with Columbus businesses?",
    a: "No. We're based in central Ohio and film locally, but most of our clients are elsewhere in the US.",
  },
  {
    q: "What platforms do you cover?",
    a: "TikTok, Instagram Reels, YouTube Shorts, and the ad platforms behind them (Meta and TikTok ads) when a video proves itself organically.",
  },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Header />
      <div className="min-h-screen bg-black text-white">
        {/* Hero */}
        <section className="container mx-auto px-4 pt-10 pb-16 md:pt-16 md:pb-20 max-w-6xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full mb-6 border border-white/20 bg-white/5 backdrop-blur-md">
            <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            <span className="text-white/90 text-[0.78rem]">Based in central Ohio</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl tracking-tight font-anton leading-[0.95] mb-6 max-w-5xl">
            COLUMBUS&apos; <span className="text-primary">SHORT-FORM VIDEO</span> AGENCY
          </h1>
          <p className="text-zinc-300 text-lg md:text-xl max-w-2xl mb-8">
            Most Columbus video companies will make you a beautiful brand film. We make the
            TikToks, Reels and Shorts that actually bring you customers — and we&apos;re based
            right here in central Ohio.
          </p>
          <Link href="/get-started?utm_source=columbus_page&utm_medium=cta&utm_campaign=columbus_hero" prefetch>
            <Button size="lg" className="rounded-2xl cursor-pointer">
              Get Your Free Teardown <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </section>

        {/* What we do */}
        <section className="container mx-auto px-4 py-16 md:py-20 max-w-6xl">
          <h2 className="text-3xl md:text-5xl font-anton tracking-tight mb-12">WHAT WE DO</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHAT_WE_DO.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className="rounded-2xl border border-zinc-900 bg-zinc-950/40 p-6 md:p-8">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">{p.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">{p.body}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Results */}
        <section className="container mx-auto px-4 py-16 md:py-20 max-w-6xl">
          <h2 className="text-3xl md:text-5xl font-anton tracking-tight mb-3">
            RESULTS, <span className="text-primary">NOT PROMISES</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl mb-12">
            Real numbers from accounts we manage. No client names without permission — ask us
            on the call and we&apos;ll walk you through the screenshots.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {RESULTS.map((r) => (
              <div key={r.stat} className="rounded-2xl border border-zinc-900 bg-zinc-950/40 p-6 md:p-8">
                <div className="text-primary font-anton text-3xl md:text-4xl mb-3">{r.stat}</div>
                <p className="text-zinc-400 leading-relaxed">{r.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Local */}
        <section className="container mx-auto px-4 py-16 md:py-20 max-w-6xl">
          <h2 className="text-3xl md:text-5xl font-anton tracking-tight mb-4">
            LOCAL TEAM. <span className="text-primary">NATIONAL RESULTS.</span>
          </h2>
          <p className="text-zinc-300 text-lg max-w-3xl">
            We&apos;re based in the Columbus area and work with brands across the country. If
            you&apos;re local, we&apos;ll film with you in person. If you&apos;re not, our remote
            production system has taken accounts to millions of views without us ever being in
            the same room.
          </p>
        </section>

        {/* FAQ */}
        <section className="container mx-auto px-4 py-16 md:py-20 max-w-6xl">
          <h2 className="text-3xl md:text-5xl font-anton tracking-tight mb-12">FAQ</h2>
          <div className="grid gap-6 max-w-3xl">
            {FAQS.map((f) => (
              <div key={f.q} className="rounded-2xl border border-zinc-900 bg-zinc-950/40 p-6 md:p-8">
                <h3 className="text-lg font-semibold text-white mb-2">{f.q}</h3>
                <p className="text-zinc-400 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Close */}
        <section className="container mx-auto px-4 pb-20 md:pb-28 max-w-6xl text-center">
          <h2 className="text-3xl md:text-5xl font-anton tracking-tight mb-4">
            READY TO STOP POSTING AND <span className="text-primary">START GROWING?</span>
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto mb-8">
            Book your free 15-minute teardown. We&apos;ll look at your content before the call
            and tell you exactly why it isn&apos;t selling — and what we&apos;d do instead.
          </p>
          <Link href="/get-started?utm_source=columbus_page&utm_medium=cta&utm_campaign=columbus_close" prefetch>
            <Button size="lg" className="rounded-2xl cursor-pointer">
              Get Your Free Teardown <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </section>
      </div>
      <Footer />
    </>
  );
}
