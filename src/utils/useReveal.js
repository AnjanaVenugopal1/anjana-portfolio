import { useEffect } from "react";
import gsap from "gsap";

export default function useReveal(sectionRef, targetsRef) {
  useEffect(() => {
    if (!sectionRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        const elements = targetsRef.current.filter(Boolean);

        gsap.set(elements, { opacity: 1, y: 0 });

        gsap.fromTo(
          elements,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.15,
            immediateRender: false,
          }
        );

        observer.disconnect();
      },
      { threshold: 0.2 }
    );

    observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);
}
