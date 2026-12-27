// Shows one of the texts. All of them share one grid cell, so a change never moves the page below.
export default function Swap({ texts, shown }) {
  return <p className="swap" aria-live="polite">{texts.map((text, i) => <span key={text} data-on={i === shown || undefined}>{text}</span>)}</p>;
}
