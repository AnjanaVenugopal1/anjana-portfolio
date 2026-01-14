import { useRef, useEffect } from "react";
import gsap from "gsap";

export default function ResearchPublication() {
  const sectionRef = useRef(null);
  const bookRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current || !bookRef.current) return;

    gsap.fromTo(
      bookRef.current,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      }
    );
  }, []);

  return (
    <section
      id="research"
      ref={sectionRef}
      className="py-28 bg-[var(--bg-primary)] text-white"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* SECTION HEADER */}
        <div className="mb-12">
          <p className="text-sm uppercase tracking-widest text-lime-400 mb-3">
            Research
          </p>
          <h2 className="text-4xl md:text-5xl font-serif">
            Research Publication
          </h2>
        </div>

        {/* DESCRIPTION (OUTSIDE THE BOOK) */}
        <p className="mb-20 max-w-2xl text-gray-400 leading-relaxed">
          This research work became a meaningful learning experience where I
          explored how machine learning and deep learning concepts are applied
          beyond coursework. Working on this paper helped me understand model
          evaluation, comparative analysis, and the importance of approaching
          experiments in a structured and thoughtful way.
          <br /><br />
          I really enjoyed working on this research with my co-author, Meenakshi
          Gireesh, whose collaboration and support were integral to the process.
          This work would not have been possible without the steady guidance and
          patient mentorship of our guide, Mahesh A S, who supported us through
          every stage of the research.
        </p>

        {/* RESEARCH PAPER / BOOK */}
        <article
          ref={bookRef}
          tabIndex={0}
          className="
            group relative
            grid md:grid-cols-2
            bg-white/5 backdrop-blur
            border border-white/10
            rounded-3xl
            overflow-hidden
            transition-all duration-300
            hover:border-lime-400/40
            focus:outline-none
          "
        >
          {/* CENTER DIVIDER */}
          <div className="
            hidden md:block
            absolute inset-y-0 left-1/2 w-px
            bg-white/10
            transition-opacity duration-300
            group-hover:opacity-60
          " />

          {/* LEFT PAGE — META */}
          <div className="p-10 md:p-12 border-b md:border-b-0 md:border-r border-white/10">
            <a
              href="https://ieeexplore.ieee.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex items-center relative
                text-xs tracking-widest text-gray-400 mb-6
                transition-all duration-300
                hover:text-lime-400
                group-hover:text-lime-400
              "
            >
              IEEE International Conference on Power, Communication and Signal Processing
              <span className="
                absolute left-0 -bottom-1 h-[1px] w-0
                bg-lime-400
                transition-all duration-300
                group-hover:w-full
              " />
            </a>

            <p className="text-sm text-gray-400 mb-2">
              Conference · 2025
            </p>

            <p className="text-sm text-gray-400 mb-8">
              Publication Type · Research Paper
            </p>

            <div className="space-y-3">
              <p className="text-sm text-gray-300">
                Keywords
              </p>

              <ul className="list-disc list-inside space-y-1 text-sm text-gray-300">
                {[
                  "Cyberbullying Detection",
                  "Machine Learning",
                  "Deep Learning",
                  "Dynamic Fusion",
                ].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* RIGHT PAGE — CONTENT */}
          <div className="p-10 md:p-12">
            <h3 className="
              text-2xl md:text-3xl font-semibold leading-snug mb-6
              transition-colors duration-300
              group-hover:text-lime-400
            ">
              Hybrid Models with Dynamic Fusion for Cyberbullying Detection:
              <span className="
                block text-gray-300 font-normal mt-1
                transition-colors duration-300
                group-hover:text-lime-400/70
              ">
                A Comparative Analysis
              </span>
            </h3>

            <p className="text-gray-300 leading-relaxed mb-6 max-w-3xl">
              This research explores and compares multiple hybrid machine learning
              and deep learning model combinations using a dynamic fusion
              approach. The study evaluates performance on a balanced dataset to
              identify the most effective multi-class cyberbullying detection
              model.
            </p>

            <ul className="space-y-2 text-gray-300 mb-8 list-disc list-inside">
              <li>Designed and evaluated four hybrid ML/DL model architectures.</li>
              <li>Applied dynamic fusion techniques to enhance classification accuracy.</li>
              <li>Performed comparative analysis across multiple evaluation metrics.</li>
            </ul>

            <a
              href="https://ieeexplore.ieee.org/document/11036008"
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex items-center gap-2
                text-lime-400 font-medium
                transition-all duration-300
                hover:gap-3
              "
            >
              Read on IEEE Xplore
              <span aria-hidden>→</span>
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
