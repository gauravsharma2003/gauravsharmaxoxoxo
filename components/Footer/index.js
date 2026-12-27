import Link from "next/link";
import { useRouter } from "next/router";
import assetUrl from "../../asset-url";

const pages = [
  ["/experience", "Experience"],
  ["/case-studies", "Case studies"],
  ["/projects", "Projects"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

export default function Footer() {
  const { asPath } = useRouter();

  return (
    <footer>
      {/* The home page ends with the same links. */}
      {asPath !== "/" && (
        <section aria-label="Get in touch">
          <p><b>Gaurav Sharma</b>, Associate Product Manager at Paytm, based in Delhi. If you&rsquo;re hiring, or just curious, say hello.</p>
          <ul>
            <li><a href="mailto:sharmagauravxo@gmail.com">Email me</a></li>
            <li><a href="https://www.linkedin.com/in/gauravsharma2003/" target="_blank" rel="noopener">LinkedIn</a></li>
            <li><a href={assetUrl("/assets/resume/Gaurav.pdf")} download="Gaurav-Sharma-Resume.pdf">Resume (PDF)</a></li>
          </ul>
        </section>
      )}
      <nav aria-label="All pages">
        <ul>
          {pages.map(([href, name]) => (
            <li key={href}>
              <Link href={href} prefetch={false}>
                <a aria-current={asPath === href ? "page" : undefined}>{name}</a>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}
