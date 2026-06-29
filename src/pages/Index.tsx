import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Quote } from "@/components/site/Quote";
import { Authority } from "@/components/site/Authority";
import { AIHook } from "@/components/site/AIHook";
import { Capabilities } from "@/components/site/Capabilities";
import { Partnerships } from "@/components/site/Partnerships";
import { Impact } from "@/components/site/Impact";
import { Insights } from "@/components/site/Insights";
import { CTA } from "@/components/site/CTA";
import { Footer } from "@/components/site/Footer";
import { I18nProvider } from "@/lib/i18n";

export default function Index() {
  return (
    <I18nProvider>
      <main className="min-h-screen">
        <Nav />
        <Hero />
        <Quote />
        <Authority />
        <AIHook />
        <Capabilities />
        <Partnerships />
        <Impact />
        <Insights />
        <CTA />
        <Footer />
      </main>
    </I18nProvider>
  );
}
