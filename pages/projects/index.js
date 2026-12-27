import Link from "next/link";
import SEO from "../../components/SEO";
import Mark from "../../components/Mark";
import projectData from "../../project-data";

export default function Projects() {
  return (
    <main id="main" tabIndex="-1">
      <SEO
        title="Software Projects and Apps | Gaurav Sharma"
        desc="Apps by Gaurav Sharma: the Wavify music player, the Skying sunset forecast, This Day That Year, an online store and more, with source code."
      />
      <section className="sec hero orange" data-color="orange">
        <h1>Things I&apos;ve built</h1>
        <p>Some of these make a day a little easier. Some were just <Mark>a good excuse to learn something</Mark>. I like both kinds.</p>
        <p>Start with Wavify, and turn your sound on.</p>
        <div className="tiles">
          {projectData.map(({ link, img, alt, title, miniDesc }, index) => (
            <Link href={`/projects/${link}`} key={link} prefetch={false}>
              <a className="tile">
                <img src={img} width="1600" height="1000" alt={alt} loading={index ? "lazy" : undefined} decoding="async" />
                <h2>{title}</h2>
                <p>{miniDesc}</p>
              </a>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
