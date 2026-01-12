import React, { useState } from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Projects from "../components/Projects";
import ProjectModal from "../components/ProjectModal";
import Experience from "../components/Experience";
import Education from "../components/Education";
import Skills from "../components/Skills";
import GitHub from "../components/Github";
import Certificates from "../components/Certificates";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

// Import project screenshots
import recipeNest from "../assets/recipeNest.png";
import smartHomeManager from "../assets/smartHomeManager.PNG";

const projectsData = [
  {
    title: "RecipeNest",
    short:
      "Full-stack recipe sharing platform with user authentication, recipe creation, and responsive UI.",
    long: "Developed RecipeNest, a full-stack web application that allows users to create, share, and explore recipes. Implemented secure user authentication, dynamic recipe management, and responsive design using modern web technologies.",
    tech: ["React", "Firebase (Authentication, Realtime Database)"],
    image: recipeNest,
    link: "https://github.com/Shiv-Sonwane/RecipeNest",
    deploy: "https://recipes-nest74.netlify.app/",
  },
  {
    title: "smartHome Manager",
    short:
      "Web application to monitor and manage smart home devices with real-time status updates.",
    long: "Built SmartHome Manager, a web application to manage and monitor smart home devices. The system supports real-time device status tracking, user-friendly dashboards, and scalable backend APIs for efficient device management.",
    tech: ["React with centralized state management using Redux Toolkit"],
    image: smartHomeManager,
    link: "https://github.com/Shiv-Sonwane/Masai/tree/main/build_week/smarthome_manger",
    deploy: "https://smart-home-manager.netlify.app/",
  }
];

const skillsData = [
  "Data Structures",
  "Algorithms",
  "C",
  "C++",
  "HTML",
  "CSS",
  "JavaScript",
  "REST APIs",
  "MySQL",
  "Spring",
];
const toolsData = ["IntelliJ", "VSCode", "MySQL Server", "MongoDB", "Git"];

export default function Portfolio() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <div className="min-h-screen text-gray-100 space-y-60 antialiased">
      <Header />
      <main className="max-w-[1200px] mx-auto px-6 py-12 space-y-60">
        <Hero />
        <Education />
        <Certificates />
        <Experience />
        <Projects projects={projectsData} onOpen={setActiveProject} />
        <Skills skills={skillsData} tools={toolsData} />
        <GitHub />
        <Contact />
        <Footer />
      </main>

      {activeProject !== null && (
        <ProjectModal
          project={projectsData[activeProject]}
          onClose={() => setActiveProject(null)}
        />
      )}
    </div>
  );
}
