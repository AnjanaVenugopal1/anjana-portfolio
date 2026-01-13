"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function PracticalExperience() {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      }
    );

    gsap.fromTo(
      itemsRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.12,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 75%",
        },
      }
    );
  }, []);

  return (
    <section
      id="practical"
      ref={sectionRef}
      className="py-32 bg-[#0a0a0a] text-white"
    >
      <div className="max-w-6xl mx-auto px-6">

       
        <div className="mb-16 max-w-2xl">
          <p className="text-sm uppercase tracking-widest text-lime-400 mb-3">
            Experience
          </p>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight">
            Practical Experience
          </h2>
        </div>

        
        <div
          ref={cardRef}
          className="
            relative
            border border-white/10
            rounded-2xl
            p-10 md:p-12
            bg-black/40
            backdrop-blur-sm
          "
        >
          
          <span className="absolute left-0 top-10 bottom-10 w-[2px] bg-lime-400" />

          <h3
            ref={(el) => (itemsRef.current[0] = el)}
            className="text-2xl font-semibold mb-2"
          >
            MEA(R)N Full Stack Development - Training & Projects
          </h3>

          <p
            ref={(el) => (itemsRef.current[1] = el)}
            className="text-gray-400 mb-8"
          >
            Academic & Internship-Oriented Learning
          </p>

          <ul className="space-y-4 text-gray-300 mb-10">
            {[
              "Building responsive and interactive web interfaces using modern frontend tools.",
              "Working with JavaScript, React, and component-based UI development.",
              "Learning backend fundamentals including APIs, databases, and application flow.",
              "Applying version control, debugging, and clean coding practices through projects.",
              "Translating requirements into functional features through hands-on practice.",
            ].map((item, i) => (
              <li
                key={i}
                ref={(el) => (itemsRef.current[i + 2] = el)}
                className="flex gap-3"
              >
                <span className="text-lime-400 mt-1">▹</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          
          <div className="flex flex-wrap gap-3">
            {[
              "HTML5",
              "CSS3",
              "JavaScript",
              "React",
              "Tailwind CSS",
              "MongoDB",
              "Node.js",
              "Express.js",
              "Git & GitHub",
            ].map((tech, i) => (
              <span
                key={tech}
                ref={(el) => (itemsRef.current[i + 10] = el)}
                className="
                  px-4 py-1.5
                  rounded-full text-sm
                  border border-white/10
                  text-gray-300
                  hover:text-lime-400
                  hover:border-lime-400/40
                  transition-colors duration-300
                "
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
