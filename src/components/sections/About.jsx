import { GraduationCap, Code2, Brain, Users } from "lucide-react";

import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import AboutCard from "../cards/AboutCard";

const cards = [
  {
    icon: GraduationCap,
    title: "Education",
    description: "Pursuing B.Tech in Computer Science (AI & ML) at Acropolis Institute of Technology & Research, with a focus on software engineering, artificial intelligence, and problem-solving.",
  },

  {
    icon: Code2,
    title: "Software Development",
    description: "Building full-stack web and mobile applications, REST APIs, and database-driven systems using Spring Boot, React, Next.js, React Native, and PostgreSQL.",
  },

  {
    icon: Brain,
    title: "AI/ML & Generative AI",
    description: "Exploring machine learning, deep learning, and Generative AI through hands-on projects involving local LLMs, LangChain, natural language processing, and intelligent automation.",
  },

  {
    icon: Users,
    title: "Technical Leadership",
    description: "Serving as the Technical Head of AI Nexus Club, leading technical initiatives, organizing hackathons, collaborating with student developers, and building solutions for the college community.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-32">
      <Container>
        <SectionHeading subtitle="Get To Know Me" title="About Me" />

        <div className="grid gap-6 md:grid-cols-2">
          {cards.map((card) => (
            <AboutCard key={card.title} {...card} />
          ))}
        </div>
      </Container>
    </section>
  );
}
