import { Hero } from "../components/sections/Hero/Hero";
import { Problem } from "../components/sections/Problem/Problem";
import { ValueLeak } from "../components/sections/ValueLeak/ValueLeak";
import { UnifiedIntelligence } from "../components/sections/UnifiedIntelligence/UnifiedIntelligence";
import { MoonMethod } from "../components/sections/MoonMethod/MoonMethod";
import { Manifesto } from "../components/sections/Manifesto/Manifesto";
import { CTA } from "../components/sections/CTA/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <ValueLeak />
      <UnifiedIntelligence />
      <MoonMethod />
      <Manifesto />
      <CTA />
    </>
  );
}