// Post-submission page for leads under the $2,500/mo budget floor.
// The lead is still recorded (sheet + email + Meta Lead event) but we do not
// show the booking calendar. Honest message, free resources, invitation to
// come back when the budget is there.

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thanks for applying",
  description: "Thanks for applying. Here is what we recommend next.",
  robots: { index: false, follow: false },
};

export default function ThanksResourcesPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 py-10 md:py-14 max-w-3xl">
        <div className="flex justify-center mb-8">
          <Link href="/" prefetch>
            <Image
              src="/brand/vsc-logo.svg"
              alt="Viral Slice Co."
              width={96}
              height={30}
              priority
            />
          </Link>
        </div>

        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full mb-5 border border-primary/30 bg-primary/10">
            <span className="text-primary text-[0.78rem] font-medium">Application received</span>
          </div>
          <h1 className="text-4xl md:text-5xl tracking-tight font-anton mb-4">
            THANKS. HERE&apos;S THE <span className="text-primary">HONEST ANSWER.</span>
          </h1>
          <p className="text-zinc-300 text-base md:text-lg max-w-xl mx-auto">
            Our engagements start at $2,500 a month. Based on what you shared,
            we&apos;re probably not the right fit yet. We&apos;d rather tell you that
            now than on a call.
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-900 bg-zinc-950 p-8 space-y-6">
          <h2 className="text-xl font-semibold text-white">What we&apos;d do in your position</h2>
          <ul className="space-y-4 text-zinc-300 text-sm md:text-base">
            <li className="flex gap-3">
              <span className="text-primary font-semibold shrink-0">1.</span>
              <span>
                Post consistently yourself before you pay anyone. Three short
                videos a week, every week. Volume teaches you what your
                audience responds to faster than any agency can.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-semibold shrink-0">2.</span>
              <span>
                Steal our structure. Browse{" "}
                <Link href="/" className="text-primary hover:underline">
                  the work on our site
                </Link>{" "}
                and copy the format: a hook in the first two seconds, one idea
                per video, a clear reason to follow.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-semibold shrink-0">3.</span>
              <span>
                Come back when the budget is there. Reapply any time at{" "}
                <Link href="/get-started" className="text-primary hover:underline">
                  viralsliceco.com/get-started
                </Link>
                . We keep your application on file.
              </span>
            </li>
          </ul>
        </div>

        <div className="mt-10 text-center text-sm text-zinc-500">
          Questions? Email{" "}
          <a className="text-primary hover:underline" href="mailto:james@viralsliceco.com">
            james@viralsliceco.com
          </a>
          . See everything we do on the{" "}
          <Link href="/services" className="text-primary hover:underline">
            services page
          </Link>
          .
        </div>
      </div>
    </main>
  );
}
