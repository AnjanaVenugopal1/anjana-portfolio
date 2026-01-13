"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function ProjectsPublications() {
  const tweenRef = useRef(null);
  const trackRef = useRef(null);

  const projects = [
    {
      title: "Portfolio: Priya Kuriyan",
      description:
        "My first web project, built to understand HTML structure and basic CSS styling through a personal portfolio.",
      tech: "HTML · CSS",
      image: "/projects/priya-portfolio1.png",
      link: "https://portfolio-website-priyakuriyan8252f8.netlify.app/",
    },
    {
      title: "Itihasa: Travel Journal",
      description:
        "A travel journal website created to explore modern layouts, spacing, and responsive design using utility-first CSS.",
      tech: "HTML · Tailwind CSS",
      image: "/projects/itihasa.jpg",
      link: "https://itihasa-traveljournal-tailwind-0e25be.netlify.app/",
    },
    {
      title: "Discount Calculator",
      description:
        "A simple JavaScript application focused on implementing core logic, calculations, and DOM interactions.",
      tech: "HTML · CSS · JavaScript",
      image: "/projects/discount-calculator.jpg",
      link: "https://discount-calc-react.netlify.app/",
    },
    {
      title: "Car World",
      description:
        "Interactive JavaScript-based project showcasing dynamic UI behavior and event-driven functionality.",
      tech: "HTML · CSS · JavaScript",
      image: "/projects/carworld.png",
      link: "https://carworld-task-66ef54.netlify.app/",
    },
    {
      title: "Along Dusty Roads (Clone)",
      description:
        "A UI clone of a travel website, built to improve layout accuracy, visual hierarchy, and design consistency.",
      tech: "HTML · CSS · JavaScript",
      image: "/projects/along-dusty-roads.jpg",
      link: "https://alongdustyroads-clnwebsite-tsk-e793c3.netlify.app/",
    },
    {
      title: "Weather Application",
      description:
        "A lightweight web app that fetches and displays real-time weather data using a public API.",
      tech: "HTML · CSS · JavaScript · API",
      image: "/projects/weather.png",
      link: "https://weather-check-app-2a1617.netlify.app/",
    },
    {
      title: "The Book of Time",
      description:
        "An interactive storytelling website featuring scroll-based animations and smooth transitions.",
      tech: "HTML · CSS · JavaScript · GSAP",
      image: "/projects/bookoftime.png",
      link: "https://thebookoftime-gsapproject-26560c.netlify.app/",
    },
    {
      title: "PawDiary",
      description:
        "A full-stack pet care management system with profiles, vaccination tracking, and reminders.",
      tech: "React · Firebase · Firestore",
      image: "/projects/pawdiary.png",
      link: "https://pawdiary.vercel.app/",
    },
  ];

  useEffect(() => {
    const track = trackRef.current;

    gsap.set(track, { x: 0 });

    tweenRef.current = gsap.to(track, {
      x: () => -(track.scrollWidth / 2),
      duration: 90, 
      ease: "none",
      repeat: -1,
      paused: true,
    });

   
    const timeout = setTimeout(() => {
      tweenRef.current?.play();
    }, 4500);

    return () => {
      clearTimeout(timeout);
      tweenRef.current?.kill();
    };
  }, []);

  const pause = () => tweenRef.current?.pause();
  const play = () => tweenRef.current?.play();

  return (
    <section
      id="projects"
      className="py-28 bg-[var(--bg-primary)] text-white overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6">
        
        <div className="mb-20">
          <p className="text-sm uppercase tracking-widest text-lime-400 mb-3">
            Projects
          </p>
          <h2 className="text-4xl md:text-5xl font-serif">
            Learning Journey & Selected Works
          </h2>
        </div>

        <p className="mt-8 mb-20 max-w-2xl text-gray-400 leading-relaxed">
          I began my journey by learning the basics of HTML and CSS, building simple static pages to understand structure and layout. 
          Over time, I explored modern styling with Bootstrap and Tailwind CSS, strengthened my JavaScript fundamentals through interactive projects, 
          and gradually moved into animations, APIs, and full-stack development. Each project here reflects this gradual growth and my approach to learning by
          building.
        </p>

        <div className="relative overflow-hidden pt-4">
          <div ref={trackRef} className="flex gap-10 flex-nowrap">
            {projects.map((project, index) => (
              <a
                key={index}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={pause}
                onMouseLeave={play}
                className="
                  project-card
                  min-w-[360px] max-w-[360px]
                  bg-white/5 backdrop-blur
                  border border-white/10
                  rounded-3xl overflow-hidden
                  transition-all duration-300
                  hover:-translate-y-2
                  hover:border-lime-400/60
                "
              >
                
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="
                      w-full h-full object-cover object-center
                      grayscale
                      transition-all duration-500
                      hover:grayscale-0
                      hover:scale-105
                    "
                  />
                  <div className="absolute inset-0 bg-black/35" />
                </div>

                
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">
                    {project.title}
                  </h3>

                  <p className="text-gray-300 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <p className="text-sm text-gray-400">
                    {project.tech}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
