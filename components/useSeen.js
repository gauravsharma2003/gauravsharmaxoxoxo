import { useEffect } from "react";

// Marks an element the first time it scrolls into view, then plays its scene once.
export default function useSeen(ref, onSeen) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        entry.target.dataset.seen = "";
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) onSeen?.();
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
}
