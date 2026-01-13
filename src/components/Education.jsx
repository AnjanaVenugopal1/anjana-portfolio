import { useRef, useEffect } from "react";
import gsap from "gsap";

export default function Education() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.fromTo(
      cardsRef.current,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.2,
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
      id="education"
      ref={sectionRef}
      className="py-28 bg-[var(--bg-primary)] text-white"
    >
      <div className="max-w-6xl mx-auto px-6">

        
        <div className="mb-20">
          <p className="text-sm uppercase tracking-widest text-lime-400 mb-3">
            Education
          </p>
          <h2 className="text-4xl md:text-5xl font-serif">
            Academic Background
          </h2>
        </div>

        
        <div className="space-y-14">

          
          <div
            ref={(el) => (cardsRef.current[0] = el)}
            className="group grid grid-cols-[110px_1fr] gap-10 items-start"
          >
            
            <p className="
              text-sm text-gray-500 pt-1
              transition-opacity duration-300
              group-hover:opacity-60
            ">
              2020 - 2025
            </p>

            
            <div className="
              border-l border-white/10 pl-8
              transition-all duration-300
              group-hover:border-lime-400/60
            ">
              <h3 className="
                text-2xl font-semibold mb-2
                transition-colors duration-300
                group-hover:text-lime-400
              ">
                Master of Computer Applications
                <span className="
                  text-gray-400 font-normal text-base
                  group-hover:text-lime-400/70
                ">
                  {" "} (Integrated 5-year Program)
                </span>
              </h3>

              <p className="
                text-gray-300
                transition-colors duration-300
                group-hover:text-gray-200
              ">
                Amrita School of Computing, Amrita Vishwa Vidyapeetham, Kochi
              </p>

              <p className="text-gray-500 text-sm mt-2">
                Graduation · 2025
              </p>
            </div>
          </div>

          
          <div
            ref={(el) => (cardsRef.current[1] = el)}
            className="group grid grid-cols-[110px_1fr] gap-10 items-start"
          >
            <p className="
              text-sm text-gray-500 pt-1
              transition-opacity duration-300
              group-hover:opacity-60
            ">
              2018 - 2020
            </p>

            <div className="
              border-l border-white/10 pl-8
              transition-all duration-300
              group-hover:border-lime-400/60
            ">
              <h3 className="
                text-2xl font-semibold mb-2
                transition-colors duration-300
                group-hover:text-lime-400
              ">
                Senior School Certificate Examination
              </h3>

              <span className="text-gray-400 font-normal text-base group-hover:text-lime-400/70">
              {" "} (Central Board of Secondary Education)
              </span>

              <p className="
                text-gray-300
                transition-colors duration-300
                group-hover:text-gray-200
              ">
                Jama-Ath Res: Public School, Padamugal
              </p>

              <p className="text-gray-500 text-sm mt-2">
                Completion · 2020
              </p>
            </div>
          </div>

          
          <div
            ref={(el) => (cardsRef.current[2] = el)}
            className="group grid grid-cols-[110px_1fr] gap-10 items-start"
          >
            <p className="
              text-sm text-gray-500 pt-1
              transition-opacity duration-300
              group-hover:opacity-60
            ">
              2016 - 2018
            </p>

            <div className="
              border-l border-white/10 pl-8
              transition-all duration-300
              group-hover:border-lime-400/60
            ">
              <h3 className="
                text-2xl font-semibold mb-2
                transition-colors duration-300
                group-hover:text-lime-400
              ">
                Secondary School Examination
               
              </h3>

              <span className="text-gray-400 font-normal text-base group-hover:text-lime-400/70">
              {" "} (Central Board of Secondary Education)
              </span>

              <p className="
                text-gray-300
                transition-colors duration-300
                group-hover:text-gray-200
              ">
                Jama-Ath Res: Public School, Padamugal
              </p>

              
              <p className="text-gray-500 text-sm mt-2">
                Completion · 2018
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
