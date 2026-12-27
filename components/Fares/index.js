import { useState } from "react";
import Swap from "../Swap";

// Phosphor icons, fill weight: "question" and "shield-check".
const fares = [
  {
    price: "₹21,000",
    from: "A site that's new to you",
    reply: "Brave. The people I talked to would first read reviews, and ask their friends.",
    path: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,168a12,12,0,1,1,12-12A12,12,0,0,1,128,192Zm8-48.72V144a8,8,0,0,1-16,0v-8a8,8,0,0,1,8-8c13.23,0,24-9,24-20s-10.77-20-24-20-24,9-24,20v4a8,8,0,0,1-16,0v-4c0-19.85,17.94-36,40-36s40,16.15,40,36C168,125.38,154.24,139.93,136,143.28Z",
  },
  {
    price: "₹25,000",
    from: "An app you already know",
    reply: "You just paid ₹4,000 for peace of mind. One person told me they'd do the same, and pay up to ₹5,000 more.",
    path: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm-34.32,69.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z",
  },
];

const Fare = ({ price, from, path }) => <><svg viewBox="0 0 256 256" aria-hidden="true"><path d={path} /></svg><b>{price}</b><span>{from}</span></>;

export const FarePair = () => <div className="pick" aria-hidden="true">{fares.map((fare) => <div key={fare.price}><Fare {...fare} /></div>)}</div>;

// Lets the reader make the same choice as the people in the interviews.
export default function Fares() {
  const [chosen, setChosen] = useState(null);
  return (
    <div className="proof">
      <p><b>Same flight, two places to book it. Where do you go?</b></p>
      <div className="pick">
        {fares.map((fare) => <button key={fare.price} type="button" aria-pressed={chosen === fare} onClick={() => setChosen(fare)}><Fare {...fare} /></button>)}
      </div>
      <Swap shown={fares.indexOf(chosen) + 1} texts={["Tap one, and I'll tell you what the people I talked to said.", ...fares.map(({ reply }) => reply)]} />
      <p className="note">An example. I made up the two prices.</p>
    </div>
  );
}
