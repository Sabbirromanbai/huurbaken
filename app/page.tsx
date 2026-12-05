import { LanguageProvider } from "@/components/i18n";
import { Header } from "@/components/Header";
import { Hero, TrustStrip } from "@/components/Hero";
import {
  About,
  Comparison,
  HowItWorks,
  WhatWeBuy,
} from "@/components/Sections";
import { Contact, Faq, Footer } from "@/components/Closing";

export default function Home() {
  return (
    <LanguageProvider>
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <Comparison />
        <HowItWorks />
        <WhatWeBuy />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
