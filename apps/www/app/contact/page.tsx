import type { Metadata } from "next";
import ContactPage from "@/components/contact/ContactPage";
import Header from "@/components/header";

export const metadata: Metadata = {
  title: "Contact Us: Book a Free Content Teardown",
  description:
    "Tell us about your business and book a free 15-minute content teardown with Viral Slice Co., a short-form video agency in Columbus, Ohio. No pitch, just an honest read on your content.",
  alternates: { canonical: "https://viralsliceco.com/contact" },
};

export default function Home() {
    return(
        <>
            <Header />
            <ContactPage />
        </>
    )
}
