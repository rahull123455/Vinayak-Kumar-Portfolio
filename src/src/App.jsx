import React from "react";
import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Section from "./components/Section";
import ProjectCard from "./components/ProjectCard";
import Contact from "./components/Contact";
import { Code as CodeIcon, Smartphone, ExternalLink } from "lucide-react";

export default function App() {
  return (
    <div className="bg-gray-950 text-white min-h-screen">
      <Navbar />
      <main className="max-w-6xl mx-auto p-6 space-y-24">

        <Section title="About Me" icon={<Smartphone />}>
          <p className="text-lg leading-relaxed text-gray-300">
            I’m <span className="text-indigo-400 font-semibold">Vinayak Kumar</span>,
            a passionate <b>Computer Science student</b> specializing in
            <b> Android Development</b> and <b>Full-Stack Web Development</b>.
            My goal is to work in a <b>top tech company</b> and contribute to impactful products.
          </p>
        </Section>

        <Section title="Skills" icon={<CodeIcon />}>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-gray-300">
            <span>C++</span>
            <span>Java</span>
            <span>Kotlin</span>
            <span>Python</span>
            <span>Android</span>
            <span>SQL</span>
            <span>HTML / CSS / JS</span>
            <span>React</span>
            <span>Node.js</span>
          </div>
        </Section>

        <Section title="Projects" icon={<ExternalLink />}>
          <div className="grid md:grid-cols-3 gap-6">
            <ProjectCard
              title="DigitalTrustVote"
              description="A blockchain-based secure online voting system ensuring transparency and privacy."
              link="#"
            />
            <ProjectCard
              title="ZenBeats"
              description="A music streaming app with AI-based recommendations and playlists."
              link="#"
            />
            <ProjectCard
              title="My Online Photo Album"
              description="A cloud-based photo management app with secure uploads and album sharing."
              link="#"
            />
          </div>
        </Section>

        <Contact />
      </main>
    </div>
  );
}
