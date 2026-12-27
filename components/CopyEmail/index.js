import { useEffect, useRef, useState } from "react";

const address = "sharmagauravxo@gmail.com";

export default function CopyEmail() {
  const text = useRef(null);
  const timer = useRef();
  const [status, setStatus] = useState("");
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    let copied = true;
    try {
      await navigator.clipboard.writeText(address);
    } catch {
      window.getSelection().selectAllChildren(text.current);
      copied = document.execCommand("copy");
    }
    setStatus(copied ? "Copied. Talk soon!" : "I selected the address for you. Copy it from the menu.");
    clearTimeout(timer.current);
    if (copied) timer.current = setTimeout(() => setStatus(""), 2600);
  };

  return (
    <>
      <button className="mail" type="button" data-done={status.startsWith("Copied")} aria-label={`Copy my email address, ${address}`} onClick={copy}>
        <span ref={text}>{address}</span>
        <span className="roll" aria-hidden="true"><em>Copy</em><em>Copied</em></span>
      </button>
      <p className="note" role="status">{status}</p>
    </>
  );
}
