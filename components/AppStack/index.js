import { useRef } from "react";
import Link from "next/link";
import useSeen from "../useSeen";
import assetUrl from "../../asset-url";
import projectData from "../../project-data";

const shown = ["wavify", "skying", "this-day-that-year"];

export default function AppStack() {
  const ref = useRef(null);
  useSeen(ref);
  return (
    <div className="stack" ref={ref}>
      {shown.map((link) => {
        const project = projectData.find((item) => item.link === link);
        return (
          <Link key={link} href={`/projects/${link}`} prefetch={false}>
            <a>
              <img src={assetUrl(`/assets/images/projects/small/${link}.webp`)} width="400" height="640" alt={project.alt} loading="lazy" decoding="async" />
              <span>{project.title}</span>
            </a>
          </Link>
        );
      })}
    </div>
  );
}
