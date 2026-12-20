import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@workspace/ui/components/button";
import {
  Clapperboard,
  Youtube,
  Megaphone,
  MousePointerClick,
  Globe,
  Search,
  AppWindow,
  Workflow,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Services: Video, Websites, Ads, SEO, Apps & Automation",
  description:
    "Short-form video is the engine. Around it, Viral Slice Co. builds everything that makes it pay: websites, Meta and Google ads, SEO, long-form YouTube, custom apps and automations. Columbus, Ohio.",
  alternates: { canonical: "https://viralsliceco.com/services" },
};

const SERVICES = [
  {
    id: "short-form",
    icon: Clapperboard,
    title: "Short-Form Video",
    tag: "The core",
    body: "Strategy, scripting, production, editing, posting and reporting for TikTok, Reels and Shorts. Our clients' content earns 85M+ views a month.",
    extra: { label: "Full breakdown", href: "/brands" },
  },
  {
    id: "long-form",
    icon: Youtube,
    title: "Long-Form Video & YouTube",
    tag: "Trust builder",
    body: "Shorts get the reach. Long-form builds the trust — and the ad revenue. Our founder built his own YouTube channel past $1.1M in lifetime revenue before ever selling this as a service. We bring the same system: topics people search, titles people click, retention that holds.",
  },
  {
    id: "meta-ads",
    icon: Megaphone,
    title: "Meta Ads",
    tag: "Proven at $3.49 back per $1",
    body: "When a video proves itself organically, we put spend behind it. That's how one client turned $37K of ad spend into $130K in tracked sales. Full-funnel Meta campaigns: creative, audiences, and weekly kill-or-scale decisions.",
  },
  {
    id: "google-ads",
    icon: MousePointerClick,
    title: "Google Ads",
    tag: "Buyer intent",
    body: "Search campaigns built around the people already looking for what you sell. Tight keywords, aggressive negatives, and conversion tracking wired so every dollar reports back.",
  },
  {
    id: "websites",
    icon: Globe,
    title: "Websites & Landing Pages",
    tag: "Where views become buyers",
    body: "Views don't buy things. People on your website do. We design and build conversion-focused sites and landing pages — the same rebuilds we've shipped for our own video clients when their traffic outgrew their site.",
  },
  {
    id: "seo",
    icon: Search,
    title: "SEO",
    tag: "Compounds while ads run",
    body: "On-site structure, local search, and content built around what your customers actually type into Google — not what sounds good in a meeting.",
  },
  {
    id: "apps",
    icon: AppWindow,
    title: "App Development",
    tag: "We run our own",
    body: "Custom tools and full SaaS products. We don't just build them for clients — we build and operate our own in production, so you're hiring a team that lives with its own code.",
  },
  {
    id: "automation",
    icon: Workflow,
    title: "Automation Builds",
    tag: "Hours back",
    body: "AI and workflow automations for the unglamorous stuff: lead routing, reporting, bookkeeping, content pipelines. The hours you get back are the point.",
  },
];

export default function Page() {
  return (
    <>
      <Header />
      <div className="min-h-screen bg-black text-white">
        {/* Hero */}
        <section className="container mx-auto px-4 pt-10 pb-16 md:pt-16 md:pb-20 max-w-6xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full mb-6 border border-white/20 bg-white/5 backdrop-blur-md">
            <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            <span className="text-white/90 text-[0.78rem]">Everything we build, in one place</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl tracking-tight font-anton leading-[0.95] mb-6 max-w-5xl">
            VIDEO IS THE ENGINE.<br />
            <span className="text-primary">THIS IS THE REST OF THE MACHINE.</span>
          </h1>
          <p className="text-zinc-300 text-lg md:text-xl max-w-2xl mb-8">
            Short-form video gets you attention. Everything below is how we turn that
            attention into revenue — and most of it exists because our video clients kept
            asking &quot;can you also…&quot; and the answer was yes.
          </p>
          <Link href="/get-started?utm_source=services_page&utm_medium=cta&utm_campaign=services_hero" prefetch>
            <Button size="lg" className="rounded-2xl cursor-pointer">
              Get Your Free Teardown <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </section>

        {/* Services */}
        <section className="container mx-auto px-4 pb-16 md:pb-20 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-6">
            {SERVICES.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.id}
                  id={s.id}
                  className="rounded-2xl border border-zinc-900 bg-zinc-950/40 p-6 md:p-8 scroll-mt-24"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-primary text-xs font-semibold uppercase tracking-wide">
                      {s.tag}
                    </span>
                  </div>
                  <h2 className="text-2xl font-anton tracking-tight mb-2">{s.title.toUpperCase()}</h2>
                  <p className="text-zinc-400 leading-relaxed">{s.body}</p>
                  {s.extra && (
                    <Link
                      href={s.extra.href}
                      className="inline-flex items-center gap-1 text-primary text-sm font-medium mt-4 hover:underline"
                    >
                      {s.extra.label} <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Close */}
        <section className="container mx-auto px-4 pb-20 md:pb-28 max-w-6xl text-center">
          <h2 className="text-3xl md:text-5xl font-anton tracking-tight mb-4">
            NOT SURE WHAT YOU NEED?
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto mb-8">
            That&apos;s what the teardown is for. 15 minutes, no pitch. We&apos;ll look at your
            content, your site, and your funnel — and tell you which of these would actually
            move your number.
          </p>
          <Link href="/get-started?utm_source=services_page&utm_medium=cta&utm_campaign=services_close" prefetch>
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
