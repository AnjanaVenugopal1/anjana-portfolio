"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

export default function Home() {
  const sectionRef = useRef(null);
  const nameRef = useRef(null);
  const underlineRef = useRef(null);
  const socialRef = useRef(null);

  const cursorDotRef = useRef(null);
  const cursorRingRef = useRef(null);

  const name = ["ANJANA", "VENUGOPAL"];

  useEffect(() => {
   
    const letters = nameRef.current.querySelectorAll("span");

    gsap.fromTo(
      letters,
      { y: 100, opacity: 0, rotateX: -90, filter: "blur(10px)" },
      {
        y: 0,
        rotateX: 0,
        opacity: 1,
        filter: "blur(0px)",
        stagger: 0.05,
        duration: 1.4,
        ease: "power4.out",
      }
    );

   
    gsap.to(underlineRef.current, {
      scaleX: 1,
      delay: 1.2,
      duration: 1,
      ease: "power3.out",
    });

    
    gsap.fromTo(
      socialRef.current.children,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        delay: 1.6,
        duration: 0.8,
        ease: "power3.out",
      }
    );

    const dot = cursorDotRef.current;
    const ring = cursorRingRef.current;

    const moveCursor = (e) => {
      gsap.to(dot, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "none",
      });

      gsap.to(ring, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.35,
        ease: "power3.out",
      });
    };

    window.addEventListener("mousemove", moveCursor);

    const icons = socialRef.current.querySelectorAll("a");

    icons.forEach((icon) => {
      icon.addEventListener("mousemove", (e) => {
        const rect = icon.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(icon, {
          x: x * 0.35,
          y: y * 0.35,
          duration: 0.3,
          ease: "power3.out",
        });

        gsap.to(ring, {
          scale: 1.8,
          duration: 0.3,
        });
      });

      icon.addEventListener("mouseleave", () => {
        gsap.to(icon, {
          x: 0,
          y: 0,
          duration: 0.4,
          ease: "power3.out",
        });

        gsap.to(ring, {
          scale: 1,
          duration: 0.3,
        });
      });
    });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="
        relative min-h-screen flex items-center
        bg-[#0a0a0a] text-white overflow-hidden
        md:items-start md:pt-40
        cursor-none
      "
    >
      
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-white/5" />

      
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-2 h-2 bg-lime-400 rounded-full pointer-events-none z-50 hidden md:block -translate-x-1/2 -translate-y-1/2"
      />

      <div
        ref={cursorRingRef}
        className="fixed top-0 left-0 w-10 h-10 border border-lime-400/60 rounded-full pointer-events-none z-40 hidden md:block -translate-x-1/2 -translate-y-1/2"
      />

      
      <div
        ref={socialRef}
        className="hidden md:flex flex-col gap-7 absolute right-10 top-1/2 -translate-y-1/2 text-gray-500 z-10"
      >
        
        <span className="absolute -left-4 top-0 h-full w-px bg-white/10" />

        <a
          href="https://www.linkedin.com/in/-anjana-venugopal"
          target="_blank"
          className="text-xl hover:text-lime-400 transition-colors"
        >
          <FaLinkedinIn />
        </a>

        <a
          href="https://github.com/AnjanaVenugopal1"
          target="_blank"
          className="text-xl hover:text-lime-400 transition-colors"
        >
          <FaGithub />
        </a>

        <a
          href="mailto:anjanavenu02@gmail.com"
          className="text-xl hover:text-lime-400 transition-colors"
        >
          <HiOutlineMail />
        </a>
      </div>

      
      <div className="relative z-10 px-6 max-w-6xl">
        <p className="text-gray-400 text-lg mb-6">Hello, I’m</p>

        <h1
          ref={nameRef}
          className="font-[var(--font-heading)] text-[13vw] md:text-[8vw] tracking-[-0.02em] leading-[0.92]"
        >
          {name.map((word, i) => (
            <div key={i}>
              {word.split("").map((char, j) => (
                <span key={j} className="inline-block">
                  {char}
                </span>
              ))}
            </div>
          ))}
        </h1>

       
        <div className="relative mt-8 max-w-md">
          <span className="block text-gray-300 text-sm tracking-wide uppercase">
            Master of Computer Applications Graduate · Developer Intern
          </span>

          <span className="block mt-2 text-gray-400 text-sm">
            Focused on the intersection of technology and data
          </span>

          <span
            ref={underlineRef}
            className="absolute left-0 -bottom-3 h-[2px] w-full bg-lime-400 scale-x-0 origin-left"
          />
        </div>
      </div>
    </section>
  );
}
