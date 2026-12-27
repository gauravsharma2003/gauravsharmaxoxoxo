import { useEffect, useState } from "react";
import assetUrl from "../../asset-url";

export default function Portrait() {
  const [second, setSecond] = useState(false);

  // Browsers without scroll timelines get a simple switch between the two sizes.
  useEffect(() => {
    if (CSS.supports("animation-timeline: scroll()")) return;
    const root = document.documentElement;
    const observer = new IntersectionObserver(
      ([entry]) => root.classList.toggle("docked", !entry.isIntersecting),
      { rootMargin: "-60px 0px 0px 0px" }
    );
    observer.observe(document.querySelector("h1"));
    return () => {
      observer.disconnect();
      root.classList.remove("docked");
    };
  }, []);

  return (
    <button className="face" type="button" aria-pressed={second} aria-label="Show my other photo" onClick={() => setSecond(!second)}>
      <span>
        <img className="a" src={assetUrl("/assets/images/portrait.webp")} width="420" height="420" alt="Gaurav Sharma smiles at the camera" />
        <img className="b" src={assetUrl("/assets/images/portrait-working.webp")} width="420" height="420" alt="Gaurav Sharma sits by a window with a phone and a laptop" />
      </span>
    </button>
  );
}
