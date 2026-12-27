import { useEffect, useRef, useState } from "react";
import useSeen from "../useSeen";
import experienceData from "../../experience-data";

// Oldest first. Only the product roles are on the path.
const roles = experienceData.filter((role) => role.months).reverse();
const heights = [44, 70, 96, 122];
const pitches = [1, 9 / 8, 5 / 4, 3 / 2]; // Each later role sounds a little higher.

export default function CareerPath() {
  const steps = useRef(null);
  const ball = useRef(null);
  const at = useRef(roles.length - 1);
  const climbing = useRef(false);
  const [current, setCurrent] = useState(at.current);

  const spot = (index) => {
    const step = steps.current.children[index];
    return { x: step.offsetLeft + step.offsetWidth / 2 - 9, y: step.offsetTop - 24 };
  };
  const moveTo = ({ x, y }) => `translate(${x}px, ${y}px)`;

  const hop = (index) => {
    const from = spot(at.current);
    const to = spot(index);
    ball.current.style.transform = moveTo(to);
    if (index !== at.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ball.current.animate(
        [
          { transform: moveTo(from), easing: "cubic-bezier(.2,.6,.5,1)" },
          { transform: moveTo({ x: (from.x + to.x) / 2, y: Math.min(from.y, to.y) - 22 }), easing: "cubic-bezier(.5,0,.8,.5)" },
          { transform: moveTo(to) },
        ],
        420
      );
    }
    at.current = index;
  };
  const pick = (index) => {
    climbing.current = false;
    hop(index);
    setCurrent(index);
  };

  // Only the ball climbs. The text stays on the current role, so there is time to read it.
  useSeen(steps, async () => {
    climbing.current = true;
    for (let index = 0; index < roles.length && climbing.current; index++) {
      hop(index);
      await new Promise((resolve) => setTimeout(resolve, 560));
    }
  });
  useEffect(() => {
    const observer = new ResizeObserver(() => {
      // React 17 clears the refs before it runs the cleanup below.
      if (ball.current) ball.current.style.transform = moveTo(spot(at.current));
    });
    observer.observe(steps.current);
    return () => {
      climbing.current = false;
      observer.disconnect();
    };
  }, []);

  return (
    <div className="path">
      <div className="steps" ref={steps} role="group" aria-label="My roles, oldest first">
        {roles.map(({ position, organization, months }, index) => (
          <button
            key={position + organization}
            className="step"
            type="button"
            style={{ "--m": months, "--h": `${heights[index]}px` }}
            aria-pressed={index === current}
            data-pitch={pitches[index]}
            aria-label={`${position}, ${organization}`}
            onClick={() => pick(index)}
            // Not "enter": a scroll that moves a step below a still mouse must not select it.
            onPointerMove={(event) => event.pointerType === "mouse" && index !== at.current && pick(index)}
          />
        ))}
        <span className="ball" ref={ball} aria-hidden="true" />
      </div>
      <div className="ends"><span>July 2024</span><span className="hint">Tap a step</span><span>Now</span></div>
      <ol className="roles">
        {roles.map(({ position, organization, date, short }, index) => (
          <li key={position + organization} data-on={index === current}>
            <b>{position}, {organization}</b>
            <span>{date}</span>
            {short}
          </li>
        ))}
      </ol>
    </div>
  );
}
