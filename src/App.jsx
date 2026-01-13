import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import About from "./components/About";
import Education from "./components/Education";
import ProjectsPublications from "./components/ProjectsPublications";
// import Skills from "./components/Skills";

import SkillsSnapTrack from "./components/SkillsSnapTrack";


import Contact from "./components/Contact";
import PracticalExperience from "./components/PracticalExperience";
import ResearchPublication from "./components/ResearchPublication";

export default function App() {
  return (
    <>
      <Navbar />
     <main className="mt-16">
  <section id="home"><Home /></section>

  <section id="about"><About /></section>

  <section id="practical"><PracticalExperience /></section>

  <section id="education"><Education /></section>

  <section id="research"><ResearchPublication /></section>

  <section id="projects"><ProjectsPublications /></section>

 

<section id="skills"><SkillsSnapTrack /></section>

  <section id="contact"><Contact /></section>
</main>

      <Footer />
    </>
  );
}
