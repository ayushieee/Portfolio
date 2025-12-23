import { Hero } from "./components/Hero";
import { WhatIDo } from "./components/WhatIDo";
import { CoolWins } from "./components/CoolWins";
import { Timeline } from "./components/Timeline";
import { Tools } from "./components/Tools";
import { CaseStudies } from "./components/CaseStudies";
import { WorkingWithMe } from "./components/WorkingWithMe";
import { Contact } from "./components/Contact";

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Hero />
      <WhatIDo />
      <CoolWins />
      <CaseStudies />
      <Timeline />
      <Tools />
      <WorkingWithMe />
      <Contact />
    </div>
  );
}
