import type { Metadata } from "next";
import BrandsPage from "@/components/brands/BrandsPage";
import Header from "@/components/header";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Short-Form Video for Brands",
  description:
    "Done-for-you short-form video for brands: strategy, scripting, production, editing and reporting. We turn attention into customers — $37K in ad spend became $130K in sales for one client. Book a free teardown.",
  alternates: { canonical: "https://viralsliceco.com/brands" },
};

export default function Page() {
  return (
    <>
      <Header />
      <BrandsPage />
      <Footer />
    </>
  );
}
