import dynamic from 'next/dynamic';
import Header from "../components/header";
import HeroSection from "../components/hero";
import ViralVideosShowcase from "../components/viral-videos";
import { Spinner } from "@workspace/ui/components/ui/shadcn-io/spinner";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://viralsliceco.com/#business",
  "name": "Viral Slice Co.",
  "legalName": "Stauffer Media Group LLC",
  "description": "Short-form video agency in Columbus, Ohio. Strategy, scripting, production, editing, posting, and paid amplification for TikTok, Instagram Reels, and YouTube Shorts.",
  "url": "https://viralsliceco.com",
  "logo": "https://viralsliceco.com/vsc-large.png",
  "image": "https://viralsliceco.com/vsc-large.png",
  "email": "hello@viralsliceco.com",
  "telephone": "+1-407-758-7472",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Columbus",
    "addressRegion": "OH",
    "addressCountry": "US"
  },
  "areaServed": [
    { "@type": "City", "name": "Columbus" },
    { "@type": "State", "name": "Ohio" },
    { "@type": "Country", "name": "United States" }
  ],
  "sameAs": [
    "https://instagram.com/viralsliceco",
    "https://linkedin.com/company/viralsliceco"
  ],
  "serviceType": [
    "Short-Form Video Production",
    "Social Media Video Marketing",
    "Video Content Strategy",
    "Video Editing",
    "TikTok Marketing",
    "Instagram Reels Production",
    "YouTube Shorts Production",
    "Long-Form Video Production",
    "YouTube Marketing",
    "Website Design",
    "Landing Page Design",
    "Search Engine Optimization",
    "Meta Ads Management",
    "Google Ads Management",
    "App Development",
    "Marketing Automation"
  ],
  "founder": {
    "@type": "Person",
    "name": "James Stauffer"
  }
};

const ServicesSection = dynamic(() => import("../components/services"), {
  loading: () => <div className="min-h-[600px] bg-black animate-pulse flex items-center justify-center"><Spinner /></div>
});
const GrowthPillars = dynamic(() => import("../components/growth-pillars"), {
  loading: () => <div className="min-h-[600px] bg-black animate-pulse flex items-center justify-center"><Spinner /></div>
});
const GrowthStack = dynamic(() => import("../components/growth-stack"), {
  loading: () => <div className="min-h-[500px] bg-black animate-pulse flex items-center justify-center"><Spinner /></div>
});
const ProcessClose = dynamic(() => import("../components/process-close"), {
  loading: () => <div className="min-h-[600px] bg-black animate-pulse flex items-center justify-center"><Spinner /></div>
});
const TargetAudience = dynamic(() => import("../components/target-audience"), {
  loading: () => <div className="min-h-[500px] bg-black animate-pulse flex items-center justify-center"><Spinner /></div>
});
const ResultsIntroSection = dynamic(() => import("../components/results-intro"), {
  loading: () => <div className="min-h-[400px] bg-black animate-pulse flex items-center justify-center"><Spinner /></div>
});
const ResultsSection = dynamic(() => import("../components/results"), {
  loading: () => <div className="min-h-[700px] bg-black animate-pulse flex items-center justify-center"><Spinner /></div>
});
const FounderSection = dynamic(() => import("../components/founder"), {
  loading: () => <div className="min-h-[800px] bg-black animate-pulse flex items-center justify-center"><Spinner /></div>
});
// const TestimonialsSection = dynamic(() => import("../components/testimonials"), {
//   loading: () => <div className="min-h-[400px] bg-black animate-pulse flex items-center justify-center"><Spinner /></div>
// });
const Footer = dynamic(() => import("../components/footer"), {
  loading: () => <div className="min-h-[200px] bg-black animate-pulse flex items-center justify-center"><Spinner /></div>
});

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      <div className="min-h-screen bg-black">
        <Header />
        <main>
          <HeroSection />
          <ViralVideosShowcase />
          <ServicesSection />
          <GrowthPillars />
          <GrowthStack />
          <ResultsIntroSection />
          <ResultsSection />
          <TargetAudience />
          <FounderSection />
          {/* <TestimonialsSection /> */}
          <ProcessClose />
        </main>
        <Footer />
      </div>
    </>
  );
}
