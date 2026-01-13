import { useRef, useEffect } from "react";
import gsap from "gsap";
import useReveal from "../utils/useReveal";

export default function About() {
  const sectionRef = useRef(null);
  const itemsRef = useRef([]);
  const imageRef = useRef(null);

  useReveal(sectionRef, itemsRef);

  useEffect(() => {
    gsap.to(imageRef.current, {
      y: -8,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-32 bg-[#0a0a0a] text-white"
    >
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">

        
        <div className="flex justify-center md:justify-start">
          <div
            ref={imageRef}
            className="
              relative
              w-64 h-72 md:w-72 md:h-80
              rounded-xl overflow-hidden
              border border-white/10
              shadow-[0_20px_50px_rgba(0,0,0,0.6)]
            "
          >
            
            <span className="absolute inset-0 ring-1 ring-lime-400/20 rounded-xl pointer-events-none" />

            <img
              src="/profile.png"
              alt="Anjana Venugopal"
              className="w-full h-full object-cover grayscale"
            />
          </div>
        </div>

        
        <div>

          
          <h2
            ref={(el) => (itemsRef.current[0] = el)}
            className="
              text-sm uppercase tracking-widest
              text-lime-400 mb-4
            "
          >
            About
          </h2>

          
          <h3
            ref={(el) => (itemsRef.current[1] = el)}
            className="
              font-serif
              text-4xl md:text-5xl
              tracking-tight
              mb-6
            "
          >
            A little about me.
          </h3>

          <span className="block w-12 h-[2px] bg-lime-400 mb-8" />

          <p
            ref={(el) => (itemsRef.current[2] = el)}
            className="
              text-gray-300 leading-relaxed
              max-w-xl mb-6
            "
          >
            I'm Anjana, a recent MCA graduate from Amrita Vishwa Vidyapeetham,
            currently interning at Luminar Technolab in MEA(R)N Fullstack Development.
          </p>

          <p
            ref={(el) => (itemsRef.current[3] = el)}
            className="
              text-gray-400 leading-relaxed
              max-w-xl
            "
          >
            I enjoy working at the intersection of technology, analysis, and problem-solving, where structured thinking and technical insight come together to create solutions that are effective, reliable, creative, and meaningful.

          </p>

        </div>
      </div>
    </section>
  );
}
