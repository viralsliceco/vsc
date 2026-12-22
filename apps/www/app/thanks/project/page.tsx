// Post-submission page for leads under the $2,500/mo budget floor (or who
// picked "Not sure yet"). The lead is still recorded (sheet + email + Meta
// Lead event) but we do not show the booking calendar. Instead we ask what
// they actually need: a smaller scoped project (website, ads) may still fit.

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProjectInquiryForm from "@/components/lead-form/ProjectInquiryForm";

export const metadata: Metadata = {
  title: "Thanks for applying",
  description: "Thanks for applying. Tell us what you need and we'll see if a smaller project fits.",
  robots: { index: false, follow: false },
};

export default function ThanksProjectPage() {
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
            WE MIGHT STILL BE <span className="text-primary">THE RIGHT CALL.</span>
          </h1>
          <p className="text-zinc-300 text-base md:text-lg max-w-xl mx-auto">
            Our full content engagement starts at $2,500 a month. If that&apos;s
            not where you are yet, we also take on smaller scoped projects:
            websites, paid ads, one-off builds. Tell us what you need and
            we&apos;ll come back with a straight answer and a price.
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-900 bg-zinc-950 p-6 md:p-8">
          <h2 className="text-xl font-semibold text-white mb-5">Tell us what you need</h2>
          <ProjectInquiryForm />
        </div>

        <div className="mt-10 text-center text-sm text-zinc-500">
          Prefer email?{" "}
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
