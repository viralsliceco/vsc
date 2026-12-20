import Link from "next/link";
import {
  Clapperboard,
  Youtube,
  Megaphone,
  Search,
  Globe,
  AppWindow,
  Workflow,
  ArrowRight,
} from "lucide-react";

const STACK = [
  {
    icon: Clapperboard,
    label: "Short-Form Video",
    line: "The core. TikTok, Reels and Shorts that sell.",
    href: "/services#short-form",
  },
  {
    icon: Youtube,
    label: "Long-Form & YouTube",
    line: "Built by a founder with $1.1M+ in YouTube revenue.",
    href: "/services#long-form",
  },
  {
    icon: Megaphone,
    label: "Meta & Google Ads",
    line: "Spend behind proven winners. $37K in became $130K out.",
    href: "/services#meta-ads",
  },
  {
    icon: Globe,
    label: "Websites & Landing Pages",
    line: "Views don't buy things. People on your site do.",
    href: "/services#websites",
  },
  {
    icon: Search,
    label: "SEO",
    line: "Rankings that compound while the ads run.",
    href: "/services#seo",
  },
  {
    icon: AppWindow,
    label: "App Development",
    line: "Custom tools and SaaS. We run our own in production.",
    href: "/services#apps",
  },
  {
    icon: Workflow,
    label: "Automation Builds",
    line: "AI and workflow automation for the unglamorous stuff.",
    href: "/services#automation",
  },
];

export default function GrowthStack() {
  return (
    <section className="bg-black py-16 md:py-20">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-3xl md:text-5xl font-anton tracking-tight text-white mb-3">
          VIDEO IS THE ENGINE. <span className="text-primary">THIS IS THE REST OF THE MACHINE.</span>
        </h2>
        <p className="text-zinc-400 max-w-2xl mb-10">
          Short-form video gets you attention. Everything else here exists to turn that
          attention into revenue.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {STACK.map((s) => {
            const Icon = s.icon;
            return (
              <Link
                key={s.label}
                href={s.href}
                className="group rounded-2xl border border-zinc-900 bg-zinc-950/40 p-5 hover:border-primary/40 transition-colors"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary shrink-0">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-white font-semibold">{s.label}</h3>
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed">{s.line}</p>
              </Link>
            );
          })}
          <Link
            href="/services"
            className="group rounded-2xl border border-primary/40 bg-primary/10 p-5 flex items-center justify-between hover:bg-primary/15 transition-colors"
          >
            <span className="text-white font-semibold">See all services</span>
            <ArrowRight className="h-4 w-4 text-primary group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
