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

        
        <div className="mb-20">
          <p className="text-sm uppercase tracking-widest text-lime-400 mb-3">
            Research
          </p>
          <h2 className="text-4xl md:text-5xl font-serif">
            Research Publication
          </h2>
        </div>

       <p className="mt-8 mb-20 max-w-2xl text-gray-400 leading-relaxed">
  This research work was a meaningful learning experience where I explored the practical application 
  of machine learning and deep learning concepts beyond coursework. Working on this paper helped me 
  understand model evaluation, comparative analysis, and the importance of structured experimentation. 
  I am grateful to my co-author, Meenakshi Gireesh, for her collaboration and constant support throughout 
  the research process, and to our guide, Mahesh A S, for his patient mentorship and guidance at every stage 
  of this work.
</p>

        <article
          ref={bookRef}
          className="
            group relative
            grid md:grid-cols-2
            bg-white/5 backdrop-blur
            border border-white/10
            rounded-3xl
            overflow-hidden
            transition-colors duration-300
            hover:border-lime-400/40
          "
        >
         
          <div className="
            hidden md:block
            absolute inset-y-0 left-1/2 w-px
            bg-white/10
            transition-opacity duration-300
            group-hover:opacity-60
          " />

         
          <div className="
            p-10 md:p-12
            border-b md:border-b-0 md:border-r border-white/10
          ">
            <p className="
              text-xs tracking-widest text-gray-400 mb-6
              transition-colors duration-300
              group-hover:text-gray-300
            ">
              IEEE International Conference on Power, Communication and Signal Processing
            </p>

            <p className="
              text-sm text-gray-400 mb-2
              transition-colors duration-300
              group-hover:text-gray-300
            ">
              Conference · 2025
            </p>

            <p className="
              text-sm text-gray-400 mb-8
              transition-colors duration-300
              group-hover:text-gray-300
            ">
              Publication Type · Research Paper
            </p>

            <div className="space-y-3">
              <p className="
                text-sm text-gray-300
                transition-colors duration-300
                group-hover:text-gray-200
              ">
                Keywords
              </p>

              <ul className="list-disc list-inside space-y-1 text-sm">
                {[
                  "Cyberbullying Detection",
                  "Machine Learning",
                  "Deep Learning",
                  "Dynamic Fusion",
                ].map((item) => (
                  <li
                    key={item}
                    className="
                      text-gray-300
                      transition-colors duration-300
                      group-hover:text-gray-200
                    "
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

  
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

            <p className="
              text-gray-300 leading-relaxed mb-6 max-w-3xl
              transition-colors duration-300
              group-hover:text-gray-200
            ">
              This research explores and compares multiple hybrid machine learning
              and deep learning model combinations using a dynamic fusion approach.
              The study evaluates performance on a balanced dataset to identify
              the most effective multi-class cyberbullying detection model.
            </p>

            <ul className="space-y-2 text-gray-300 mb-8 list-disc list-inside">
              {[
                "Designed and evaluated four hybrid ML/DL model architectures.",
                "Applied dynamic fusion techniques to enhance classification accuracy.",
                "Performed comparative analysis across multiple evaluation metrics.",
              ].map((point) => (
                <li
                  key={point}
                  className="
                    transition-colors duration-300
                    group-hover:text-gray-200
                  "
                >
                  {point}
                </li>
              ))}
            </ul>

            <a
              href="https://ieeexplore.ieee.org/document/11036008"
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex items-center gap-2
                text-lime-400 font-medium
                transition-all duration-300
                group-hover:gap-3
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
