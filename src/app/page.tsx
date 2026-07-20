import { Hero } from "@/components/sections/hero";
import { SocialProof } from "@/components/sections/social-proof";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { FeaturedWorks } from "@/components/sections/featured-works";
import { WhyChoose } from "@/components/sections/why-choose";
import { Process } from "@/components/sections/process";
import { Industries } from "@/components/sections/industries";
import { Testimonials } from "@/components/sections/testimonials";
import { FAQ } from "@/components/sections/faq";
import { ContactCTA } from "@/components/sections/contact-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <SocialProof />
      <About />
      <Services />
      <FeaturedWorks />
      <WhyChoose />
      <Process />
      <Industries />

      <FAQ />
      <ContactCTA />
    </>
  );
}
