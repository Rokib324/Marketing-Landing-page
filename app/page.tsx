import Image from "next/image";
import HeroSection from "@/components/hero-section";
import Features from "@/components/features-1";
import ContentSection from "@/components/content-1";
import CallToAction from "@/components/call-to-action";
import Pricing from "@/components/pricing";
import FooterSection from "@/components/footer";



export default function Home() {
  return (
    <div>
      <HeroSection />
      <Features id="features" />
      <ContentSection id="contentsection" />
      <CallToAction />
      <Pricing id="pricing" />
      <FooterSection id="footer" />
    </div>
  );
}
