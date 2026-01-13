import { useEffect, useState } from "react";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sectionIds = [
      "home",
      "about",
      "practical",
      "education",
      "research",
      "projects",
      "skills",
      "contact",
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const section = document.getElementById(sectionIds[i]);
        if (section && scrollPosition >= section.offsetTop) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/10">
      <div className="w-full px-8 py-4 flex items-center">
    
        <a href="#home">
           <div className="flex items-center gap-3 group"/>
  <img
    src="/projects/av-logo.jpg"
    alt="AV Logo"
    className="
      w-15 h-15
      object-contain
      transition-transform duration-300
      group-hover:scale-105
    "
  />
 
</a>


        <ul className="hidden md:flex ml-auto gap-10 text-sm font-medium">
          {[
            ["Home", "home"],
            ["About", "about"],
            ["Practical Experience", "practical"],
            ["Education", "education"],
            ["Research", "research"],
            ["Projects", "projects"],
            ["Skills", "skills"],
            ["Contact", "contact"],
          ].map(([label, id]) => (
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

        
        <button className="ml-auto md:hidden text-lime-400 text-2xl">
          ☰
        </button>
      </div>
    </nav>
  );
}
