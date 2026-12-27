import { useState } from "react";

// Phosphor icon "t-shirt", fill weight.
const path = "M247.59,61.22,195.83,33A8,8,0,0,0,192,32H160a8,8,0,0,0-8,8,24,24,0,0,1-48,0,8,8,0,0,0-8-8H64a8,8,0,0,0-3.84,1L8.41,61.22A15.76,15.76,0,0,0,1.82,82.48l19.27,36.81A16.37,16.37,0,0,0,35.67,128H56v80a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V128h20.34a16.37,16.37,0,0,0,14.58-8.71l19.27-36.81A15.76,15.76,0,0,0,247.59,61.22ZM35.67,112a.62.62,0,0,1-.41-.13L16.09,75.26,56,53.48V112Zm185.07-.14a.55.55,0,0,1-.41.14H200V53.48l39.92,21.78Z";

export const Shirt = () => (
  <svg className="shirt" viewBox="-77 0 410 256" aria-hidden="true">
    <g><path d={path} /><text x="128" y="150">93</text></g>
  </svg>
);

// Lets the reader feel why the game was hard.
export default function Jersey() {
  const [shown, setShown] = useState(false);
  return (
    <div className="proof">
      <Shirt key={shown} />
      <p aria-live="polite">{shown ? "Jasprit Bumrah, Mumbai Indians. Now imagine a new one every day." : "Blue jersey, number 93. You have three guesses."}</p>
      <div className="under"><button type="button" onClick={() => setShown(!shown)}>{shown ? "Hide the name" : "I give up, show me"}</button></div>
      <p className="note">An example, not a screen from the real game.</p>
    </div>
  );
}
