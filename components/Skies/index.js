import { useRef, useState } from "react";
import useSeen from "../useSeen";
import assetUrl from "../../asset-url";

// `x` keeps the best part of the photo in view when the photo is narrow.
const photos = [
  { name: "violet", x: "30%", alt: "Violet and pink clouds behind palm trees after sunset" },
  { name: "bird", x: "34%", alt: "A bird crosses an orange evening sky" },
  { name: "hill", x: "40%", alt: "Dark clouds with golden light above a round hill" },
  { name: "towers", x: "62%", alt: "White clouds and the sun between two glass towers" },
];

export default function Skies() {
  const ref = useRef(null);
  const [open, setOpen] = useState(0);
  useSeen(ref);
  return (
    <>
    <div className="skies" ref={ref} role="group" aria-label="My photos of the sky">
      {photos.map(({ name, x, alt }, index) => (
        <button
          key={name}
          type="button"
          aria-pressed={index === open}
          onClick={() => setOpen(index)}
          // Not "enter": a scroll that moves a photo below a still mouse must not open it.
          onPointerMove={(event) => event.pointerType === "mouse" && setOpen(index)}
        >
          <img src={assetUrl(`/assets/images/skies/${name}.webp`)} width="900" height="675" alt={alt} style={{ "--x": x }} loading="lazy" decoding="async" />
        </button>
      ))}
    </div>
    <p className="note">Tap a photo to open it.</p>
    </>
  );
}
