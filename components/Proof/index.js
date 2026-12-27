import { useRef } from "react";
import useSeen from "../useSeen";

// Nine of the ten rows take the color. The picture shows the share, not the number of cases.
const Cases = () => (
  <svg className="cases" viewBox="0 0 240 100" aria-hidden="true">
    <pattern id="case" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="3.6" fill="#fff" /></pattern>
    <mask id="cases"><rect width="240" height="100" fill="url(#case)" /></mask>
    <g mask="url(#cases)"><rect width="240" height="100" /><rect className="done" width="240" height="90" /></g>
  </svg>
);

// Three working days of eight hours, and 20 minutes on the same scale.
const Days = () => <div className="days" aria-hidden="true">Before<i /><i /><i />After<b>20 minutes</b></div>;

// Two months, and seven days on the same scale.
const Pace = () => <div className="days" aria-hidden="true">The estimate<i />The real time<b style={{ "--w": "11.7%" }}>7 days</b></div>;

const pictures = { cases: Cases, days: Days, pace: Pace };

export default function Proof({ role, about, number, picture, caption, children }) {
  const ref = useRef(null);
  useSeen(ref);
  const Picture = pictures[picture];
  return (
    <div className="proof" ref={ref}>
      {role && <span className={role.organization === "Paytm" ? "logo full" : "logo"}>
        <img src={role.icon} width={role.iconSize[0]} height={role.iconSize[1]} alt={role.organization} loading="lazy" decoding="async" />
      </span>}
      <p className="big">{about && <small>About </small>}{number}</p>
      <p>{children}</p>
      <Picture />
      <p className="note">{caption}</p>
    </div>
  );
}
