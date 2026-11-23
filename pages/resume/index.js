import { existsSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { SubHeader, SEO } from "../../components";
import assetUrl from "../../asset-url";
import experienceData from "../../experience-data";

const resumePath = "/assets/resume/Gaurav.pdf";

export default function Resume({ pdfUrl }) {
  return (
    <div>
      <SEO
        title="Resume | Gaurav Sharma"
        desc="Gaurav Sharma’s product management resume, including his work at Paytm and Times Internet and his B.Tech in Information Technology."
        img="public/assets/images/seo/about.webp"
      />
      <SubHeader
        title="Gaurav Sharma’s Resume"
        eyebrow="Background / Portfolio"
        caption="Associate Product Manager at Paytm, with previous product roles at Times Internet."
      />
      <div className="relative z-10 px-6 sm:px-10 md:px-20 lg:px-32 text-lightTextColor dark:text-white">
        <div className="max-w-screen-xl mx-auto">
          {pdfUrl && (
            <a href={pdfUrl} download className="inline-block mb-8 border-b border-pink font-semibold hover:text-pink">
              Download resume (PDF)
            </a>
          )}
          <section aria-labelledby="resume-experience">
            <h2 id="resume-experience" className="font-secondary text-3xl">Experience</h2>
            <ul className="mt-6">
              {experienceData.map(({ organization, position, date, desc }) => (
                <li key={date} className="border-t border-lightBgSecondaryColorTranslucent dark:border-bgSecondaryColor py-5">
                  <h3 className="text-lg font-semibold">{position} at {organization}</h3>
                  <p className="mt-1 text-sm opacity-75">{date}</p>
                  <p className="mt-3 max-w-3xl leading-relaxed">{desc.split("\n", 1)[0].replace(/^• /, "")}</p>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="resume-education" className="mt-8">
            <h2 id="resume-education" className="font-secondary text-3xl">Education</h2>
            <p className="mt-3">B.Tech in Information Technology, completed in 2026.</p>
          </section>
          <Link href="/case-studies">
            <a className="mt-8 inline-block border-b border-pink font-semibold hover:text-pink">Read my product case studies</a>
          </Link>
        </div>
      </div>
    </div>
  );
}

export function getStaticProps() {
  const pdfExists = existsSync(join(process.cwd(), "public", resumePath));
  return { props: { pdfUrl: pdfExists ? assetUrl(resumePath) : null } };
}
