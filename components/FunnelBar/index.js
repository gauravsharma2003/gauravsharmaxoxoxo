import { useEffect, useRef, useState } from "react";
import useSeen from "../useSeen";

export default function FunnelBar({ from, to, label }) {
  const ref = useRef(null);
  const timer = useRef();
  const over = useRef(false);
  const [before, setBefore] = useState(false);
  useSeen(ref);
  useEffect(() => () => clearTimeout(timer.current), []);

  const replay = () => {
    clearTimeout(timer.current);
    setBefore(true);
    timer.current = setTimeout(() => setBefore(false), 300);
  };

  return (
    <div className="proof">
      <button
        ref={ref}
        className="shift"
        type="button"
        style={{ "--from": from, "--to": to }}
        data-before={before}
        aria-label={`${label}: ${from}% before, ${to}% after. Play the change again.`}
        onClick={replay}
        // Not "enter": a scroll that moves the bar below a still mouse must not play it.
        onPointerMove={(event) => {
          if (event.pointerType !== "mouse" || over.current) return;
          over.current = true;
          if ("seen" in ref.current.dataset) replay();
        }}
        onPointerLeave={() => (over.current = false)}
      >
        <i />
      </button>
      <div className="ticks" aria-hidden="true">
        <span style={{ left: `${from}%` }}>Before</span>
        <span style={{ left: `${to}%` }}>After</span>
      </div>
      <p className="note">{label}: from {from}% to {to}%, in eight months.</p>
    </div>
  );
}
