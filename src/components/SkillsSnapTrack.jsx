import { useEffect, useRef } from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
} from "react-icons/fa";
import { SiTailwindcss, SiMongodb, SiMysql } from "react-icons/si";
import { GiArtificialIntelligence } from "react-icons/gi";

const skills = [
  { icon: FaHtml5, name: "HTML5" },
  { icon: FaCss3Alt, name: "CSS3" },
  { icon: FaJs, name: "JavaScript" },
  { icon: FaReact, name: "React" },
  { icon: SiTailwindcss, name: "Tailwind" },
  { icon: FaNodeJs, name: "Node.js" },
  { icon: SiMongodb, name: "MongoDB" },
  { icon: SiMysql, name: "MySQL" },
  { icon: GiArtificialIntelligence, name: "Machine Learning" },
  { icon: FaGitAlt, name: "Git" },
];

export default function SkillsSnapTrack() {
  const trackRef = useRef(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !track.children.length) return;

    let index = 0;

    const interval = setInterval(() => {
      if (pausedRef.current) return;

      index = (index + 1) % skills.length;
      const itemWidth = track.children[0].offsetWidth + 48;

      track.scrollTo({
        left: itemWidth * index,
        behavior: "smooth",
      });
    }, 2200);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-28 bg-[var(--bg-primary)] text-white">
      <h2 className="text-4xl font-serif text-center mb-14">Skills</h2>

      <div
        className="relative overflow-hidden"
        onMouseEnter={() => (pausedRef.current = true)}
        onMouseLeave={() => (pausedRef.current = false)}
        onTouchStart={() => (pausedRef.current = true)}
        onTouchEnd={() => (pausedRef.current = false)}
      >
        <div
          ref={trackRef}
          className="flex gap-12 px-[50%] overflow-x-auto scroll-smooth snap-x snap-mandatory no-scrollbar"
        >
          {skills.map((skill, i) => {
            const Icon = skill.icon;

            return (
              <div
                key={i}
                className="
                  snap-center min-w-[140px]
                  flex flex-col items-center gap-3
                  transition-all duration-300
                  text-lime-400 scale-105
                  md:text-gray-400 md:scale-100
                  md:hover:text-lime-400 md:hover:scale-110
                  active:text-lime-400 active:scale-110
                "
              >
                <Icon size={36} className="drop-shadow-sm" />
                <span className="text-sm tracking-wide">{skill.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
