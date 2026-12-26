import MainLayout from "./layouts/MainLayout";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import Contact from "./components/sections/Contact";

import SEO from "./components/common/SEO";

export default function App() {
  return (
    <MainLayout>
      <SEO
        title="Rishikesh Karkhanis | Software Developer & Generative AI"
        description="Software Developer and B.Tech CSE (AI & ML) 
        student building full-stack applications, scalable backend
        systems, LLM-powered solutions, and intelligent automation."
      />

      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
    </MainLayout>
  );
}
