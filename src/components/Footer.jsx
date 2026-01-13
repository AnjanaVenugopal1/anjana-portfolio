import { useRef } from "react";
import useReveal from "../utils/useReveal";

export default function Footer() {
  const sectionRef = useRef(null);
  const itemsRef = useRef([]);

  useReveal(sectionRef, itemsRef);

  return (
    <footer
      ref={sectionRef}
      className="
        mt-20 py-10
        bg-[var(--bg-primary)]
        border-t border-[var(--border-muted)]
      "
    >
      <div className="max-w-6xl mx-auto px-6 text-center space-y-3">

        
        <p
          ref={(el) => (itemsRef.current[0] = el)}
          className="text-sm text-gray-400"
        >
          © {new Date().getFullYear()}{" "}
          <span className="text-[var(--accent)] font-semibold">
            Anjana Venugopal
          </span>
        </p>

        
        <p
          ref={(el) => (itemsRef.current[1] = el)}
          className="text-xs text-gray-500 tracking-wide"
        >
          Learning, building, and refining with purpose

        </p>

       
        <div
          ref={(el) => (itemsRef.current[2] = el)}
          className="w-16 h-[1px] mx-auto bg-[var(--accent)]/40"
        />
      </div>
    </footer>
  );
}
