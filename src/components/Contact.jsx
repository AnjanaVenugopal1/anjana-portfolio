"use client";

import { useRef } from "react";
import useReveal from "../utils/useReveal";
import { Mail, Linkedin, Github } from "lucide-react";

export default function Contact() {
  const sectionRef = useRef(null);
  const itemsRef = useRef([]);

  useReveal(sectionRef, itemsRef);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-32 bg-[var(--bg-primary)] text-white"
    >
      <div className="max-w-4xl mx-auto px-6 text-center">
        
        <h2
          ref={(el) => (itemsRef.current[0] = el)}
          className="text-4xl md:text-5xl font-serif mb-6"
        >
          Get in Touch!
        </h2>

       
        <p
          ref={(el) => (itemsRef.current[1] = el)}
          className="text-gray-400 text-lg max-w-2xl mx-auto mb-16"
        >
          I’m open to internship opportunities, collaborative projects, and
          conversations around frontend development, data, and technology.
        </p>

        
        <div
          ref={(el) => (itemsRef.current[2] = el)}
          className="flex flex-col sm:flex-row justify-center gap-6"
        >
          
          <a
            href="mailto:anjanavenu02@gmail.com"
            className="
              group flex items-center gap-3 px-7 py-4 rounded-xl
              border border-white/15
              transition-all duration-300
              hover:border-lime-400
              hover:-translate-y-1
            "
          >
            <Mail size={20} className="text-lime-400" />
            <span className="text-sm font-medium">
              anjanavenu02@gmail.com
            </span>
          </a>

          
          <a
            href="https://linkedin.com/in/-anjana-venugopal"
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex items-center gap-3 px-7 py-4 rounded-xl
              border border-white/10
              transition-all duration-300
              hover:border-lime-400
              hover:text-lime-400
            "
          >
            <Linkedin size={20} />
            <span className="text-sm font-medium">
              LinkedIn
            </span>
          </a>

          
          <a
            href="https://github.com/AnjanaVenugopal1"
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex items-center gap-3 px-7 py-4 rounded-xl
              border border-white/10
              transition-all duration-300
              hover:border-lime-400
              hover:text-lime-400
            "
          >
            <Github size={20} />
            <span className="text-sm font-medium">
              GitHub
            </span>
          </a>
        </div>

        
        <p className="mt-16 text-xs text-gray-500">
          Based in India · Open to remote opportunities
        </p>
      </div>
    </section>
  );
}
