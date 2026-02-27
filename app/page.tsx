import { Benefits } from "@/components/sections/benefits";
import { CtaSection } from "@/components/sections/cta";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { Testimonials } from "@/components/sections/testimonials";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Benefits />
        <Testimonials />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
