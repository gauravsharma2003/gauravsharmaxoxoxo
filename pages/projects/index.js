import Link from "next/link";
import SEO from "../../components/SEO";
import Mark from "../../components/Mark";
import { WithArrow } from "../../components/Go";
import projectData from "../../project-data";

const Tiles = ({ projects, name, Title }) => (
  <div className={name}>
    {projects.map(({ link, img, alt, title, miniDesc }, index) => (
      <Link href={`/projects/${link}`} key={link} prefetch={false}>
        <a className="tile">
          <img src={img} width="1600" height="1000" alt={alt} loading={name === "tiles" && !index ? undefined : "lazy"} decoding="async" />
          <Title><WithArrow text={title} /></Title>
          {name === "tiles" && <p>{miniDesc}</p>}
        </a>
      </Link>
    ))}
  </div>
);

export default function Projects() {
  return (
    <main id="main" tabIndex="-1">
      <SEO
        title="Software Projects and Apps | Gaurav Sharma"
        desc="Apps by Gaurav Sharma: the Wavify music player, the Skying sunset forecast, This Day That Year, an online store and more, with source code."
      />
      <section className="sec hero orange" data-color="orange">
        <h1>Things I&rsquo;ve built</h1>
        <p>Some of these make a day a little easier. Some were just <Mark>a good excuse to learn something.</Mark> I like both kinds.</p>
        <p>Start with Wavify, and turn your sound on.</p>
        <Tiles projects={projectData.slice(0, 3)} name="tiles" Title="h2" />
      </section>
      <section className="sec orange" data-color="orange">
        <h2>Earlier experiments</h2>
        <p>Smaller projects that taught me how to build.</p>
        <Tiles projects={projectData.slice(3)} name="tiles few" Title="h3" />
      </section>
    </main>
  );
}
