"use client";

import React, { useRef } from "react";
import { LazyMotion, domAnimation } from "framer-motion";
import Header from "@/components/header/Header";
import Home from "@/components/home/Home";
import Skills from "@/components/skills/Skills";
import dynamic from "next/dynamic";

// Below-the-fold and heavy (SVG diagrams + copy for three systems): fetched when scrolled near.
const Systems = dynamic(() => import("@/components/systems/Systems"), { ssr: false });
import Portfolio from "@/components/portfolio/Portfolio";
import Resume from "@/components/resume/Resume";
import WorkWithMe from "@/components/services/WorkWithMe";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/footer/Footer";
import { BackToTop } from "@/components/ui/BackToTop";
import { HackerModeProvider } from "@/components/hacker/HackerModeProvider";
import { PaletteTrigger } from "@/components/palette/PaletteTrigger";
import { LazySection } from "@/components/ui/LazySection";
import { PaletteHint } from "@/components/palette/PaletteHint";

export default function PortfolioPage() {
  const logoRef = useRef(null);
  const introDone = true;

  return (
    <LazyMotion features={domAnimation} strict>
      <HackerModeProvider>
      <main className="main">
        <Header introDone={introDone} logoRef={logoRef} />
        <Home introDone={introDone} />
        <Skills />
        <Portfolio />
        <Resume />
        <LazySection id="systems" className="section bg-third" minHeight="70vh">
          <Systems />
        </LazySection>
        <WorkWithMe />
        <Contact />
        <Footer />
        <BackToTop />
        <PaletteTrigger />
        <PaletteHint />
      </main>
      </HackerModeProvider>
    </LazyMotion>
  );
}
