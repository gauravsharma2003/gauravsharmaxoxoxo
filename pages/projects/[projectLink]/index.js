import Link from "next/link";
import SEO from "../../../components/SEO";
import Go from "../../../components/Go";
import Clip from "../../../components/Clip";
import Skies from "../../../components/Skies";
import projectData from "../../../project-data";

export default function Project({ project, nextProject }) {
  const tryIt = project.website && <Go href={project.website}>Try {project.title}</Go>;
  const links = (
    <div className="gos">
      {!project.sections && tryIt}
      {project.github && <Go href={project.github}>See the code on GitHub</Go>}
      {nextProject ? <Go href={`/projects/${nextProject.link}`}>Next: {nextProject.title}</Go> : <Go href="/experience">See my full experience</Go>}
    </div>
  );

  return (
    <main id="main" tabIndex="-1" key={project.link}>
      <SEO title={`${project.title} | Gaurav Sharma`} desc={`${project.miniDesc} A project by Gaurav Sharma.`} />
      <article className="sec hero orange" data-color="orange">
        <Link href="/projects" prefetch={false}><a className="up">All projects</a></Link>
        <h1>{project.title}</h1>
        <p>{project.miniDesc}</p>
        <img className="photo" src={project.img} width="1600" height="1000" alt={project.alt} />
        {project.sections && tryIt}
        <p>{project.desc}</p>
        <p className="note">Built with {project.tech.join(", ")}.</p>
        {!project.sections && links}
      </article>
      {project.sections?.map(({ title, text, img, alt, skies, ...clip }, index) => (
        <section className="sec role orange" data-color="orange" key={title}>
          <h2>{title}</h2>
          <p>{text}</p>
          {skies ? <Skies /> : img ? <img className="photo" src={img} width="1600" height="1000" alt={alt} loading="lazy" decoding="async" /> : <Clip {...clip} />}
          {index === project.sections.length - 1 && links}
        </section>
      ))}
    </main>
  );
}

export function getStaticPaths() {
  return { paths: projectData.map(({ link }) => ({ params: { projectLink: link } })), fallback: false };
}

export function getStaticProps({ params }) {
  const index = projectData.findIndex(({ link }) => link === params.projectLink);
  return { props: { project: projectData[index], nextProject: projectData[index + 1] || null } };
}
