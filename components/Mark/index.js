import { useRef } from "react";
import useSeen from "../useSeen";

export default function Mark({ children }) {
  const ref = useRef(null);
  useSeen(ref);
  // The first two words stay together, so no short word is alone at the end of a line.
  return <mark ref={ref}>{children.replace(" ", "\u00a0")}</mark>;
}
