"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  const sections = [
    ["Home", "home"],
    ["About", "about"],
    ["Practical Experience", "practical"],
    ["Education", "education"],
    ["Research", "research"],
    ["Projects", "projects"],
    ["Skills", "skills"],
    ["Contact", "contact"],
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i][1]);
        if (section && scrollPosition >= section.offsetTop) {
          setActiveSection(sections[i][1]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-black border-b border-white/10">
      <div className="flex items-center h-16 px-6">

       
        <a
          href="#home"
          className="
            relative flex items-center
            transition-all duration-300
            hover:scale-105
            hover:drop-shadow-[0_0_20px_rgba(163,230,53,0.45)]
          "
        >
          <img
            src="/projects/av_logo4.png"
            alt="AV Logo"
            className="w-16 h-16 object-contain"
          />
        </a>

       
        <ul className="hidden md:flex ml-auto gap-10 text-sm font-medium">
          {sections.map(([label, id]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`
                  relative transition-colors duration-300
                  ${
                    activeSection === id
                      ? "text-lime-400"
                      : "text-gray-400 hover:text-lime-300"
                  }
                  after:absolute after:left-0 after:-bottom-1
                  after:h-[2px] after:bg-lime-400
                  after:transition-all after:duration-300
                  ${
                    activeSection === id
                      ? "after:w-full"
                      : "after:w-0 hover:after:w-full"
                  }
                `}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="ml-auto md:hidden text-lime-400 text-2xl"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

     
      <div
        className={`
          md:hidden overflow-hidden
          transition-all duration-300
          ${menuOpen ? "max-h-[500px]" : "max-h-0"}
        `}
      >
        <ul className="flex flex-col px-6 pb-6 gap-5 text-sm">
          {sections.map(([label, id]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                className={`
                  block transition-colors duration-300
                  ${
                    activeSection === id
                      ? "text-lime-400"
                      : "text-gray-400 hover:text-lime-300"
                  }
                `}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
