import { useRef, useState } from "react";
import useSeen from "../useSeen";

// Phosphor icons, fill weight.
const icons = {
  flight: "M215.52,197.26a8,8,0,0,1-1.86,8.39l-24,24A8,8,0,0,1,184,232a7.09,7.09,0,0,1-.79,0,8,8,0,0,1-5.87-3.52l-44.07-66.12L112,183.59V208a8,8,0,0,1-2.34,5.65s-14,14.06-15.88,15.88A7.91,7.91,0,0,1,91,231.41a8,8,0,0,1-10.41-4.35l-.06-.15-14.7-36.76L29,175.42a8,8,0,0,1-2.69-13.08l16-16A8,8,0,0,1,48,144H72.4l21.27-21.27L27.56,78.65a8,8,0,0,1-1.22-12.32l24-24a8,8,0,0,1,8.39-1.86l85.94,31.25L176.2,40.19a28,28,0,0,1,39.6,39.6l-31.53,31.53Z",
  train: "M184,24H72A32,32,0,0,0,40,56V184a32,32,0,0,0,32,32h8L65.6,235.2a8,8,0,1,0,12.8,9.6L100,216h56l21.6,28.8a8,8,0,1,0,12.8-9.6L176,216h8a32,32,0,0,0,32-32V56A32,32,0,0,0,184,24Zm0,176H72a16,16,0,0,1-16-16V136H200v48A16,16,0,0,1,184,200ZM96,172a12,12,0,1,1-12-12A12,12,0,0,1,96,172Zm88,0a12,12,0,1,1-12-12A12,12,0,0,1,184,172Z",
  bus: "M248,80v24a8,8,0,0,1-16,0V80a8,8,0,0,1,16,0ZM16,72a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V80A8,8,0,0,0,16,72Zm200-8V208a16,16,0,0,1-16,16H184a16,16,0,0,1-16-16v-8H88v8a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V64A32,32,0,0,1,72,32H184A32,32,0,0,1,216,64ZM104,148a12,12,0,1,0-12,12A12,12,0,0,0,104,148Zm72,0a12,12,0,1,0-12,12A12,12,0,0,0,176,148Zm24-76H56v40H200Z",
};

const trips = [
  { say: "Get me to Goa on Friday morning. Window seat, please.", ask: "The cheapest morning flight with a window seat leaves at 8:10 and lands at Mopa. It's ₹5,400 in total. Shall I book it?", by: "flight", to: "Goa", facts: ["Friday, 8:10", "Seat 14A"] },
  { say: "Two of us, by train to Jaipur, tomorrow after lunch.", ask: "The 14:05 has two seats together and gets you there before dinner. It's ₹1,640 for both. Shall I book them?", by: "train", to: "Jaipur", facts: ["Tomorrow, 14:05", "2 seats"] },
  { say: "A night bus to Rishikesh on Saturday. Just me this time.", ask: "The most comfortable one leaves at 22:30 and arrives before sunrise. It's ₹950 in total. Shall I book it?", by: "bus", to: "Rishikesh", facts: ["Saturday, 22:30", "1 seat"] },
];

export default function Voice() {
  const ref = useRef(null);
  const [index, setIndex] = useState(0);
  useSeen(ref);

  return (
    <>
      <div className="talk" ref={ref} aria-live="polite">
        {/* All trips share one grid cell, so the box always has the height of the longest one. A new key starts the scene again. */}
        {trips.map(({ say, ask, by, to, facts }, trip) => {
          const words = say.split(" ");
          return (
            <div className="trip" key={`${to} ${trip === index}`} data-on={trip === index || undefined} style={{ "--n": words.length }}>
              <p className="said">
                <span className="wave" aria-hidden="true"><i /><i /><i /><i /><i /></span>
                {words.map((word, i) => <span key={i} style={{ "--i": i }}>{word} </span>)}
              </p>
              <p className="asks">{ask}</p>
              <p className="said yes">Yes, please.</p>
              <div className="ticket">
                <p>
                  <b>Delhi</b>
                  <span className="way"><svg viewBox="0 0 256 256" role="img" aria-label={`to, by ${by},`}><path d={icons[by]} /></svg></span>
                  <b>{to}</b>
                </p>
                <p>{facts.map((fact) => <span key={fact}>{fact}</span>)}<strong>Booked</strong></p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="under talk-under">
        <button type="button" onClick={() => setIndex((index + 1) % trips.length)}>Try another trip</button>
      </div>
      <p className="note">An illustration, with trips and prices that I made up. The app is still in development.</p>
    </>
  );
}
