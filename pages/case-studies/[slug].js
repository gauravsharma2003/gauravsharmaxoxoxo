import Link from "next/link";
import SEO from "../../components/SEO";
import Go from "../../components/Go";
import FunnelBar from "../../components/FunnelBar";
import Proof from "../../components/Proof";
import Jersey from "../../components/Jersey";
import Fares from "../../components/Fares";
import assetUrl from "../../asset-url";
import caseStudies from "../../case-study-data";

export default function CaseStudy({ study, nextStudy }) {
  const [problem, work] = study.headings || ["The problem", "What I did"];
  const next = nextStudy ? <Go href={`/case-studies/${nextStudy.slug}`}>Next: {nextStudy.title}</Go> : <Go href="/experience">See my full experience</Go>;

  return (
    <main id="main" tabIndex="-1" key={study.slug}>
      <SEO title={study.metaTitle} desc={study.metaDescription} isArticle />
      <article>
        <header className="sec hero green" data-color="green">
          <Link href="/case-studies" prefetch={false}><a className="up">All case studies</a></Link>
          <h1>{study.title}</h1>
          <p>{study.summary}</p>
          <p className="mine"><b>My role:</b> {study.role}</p>
          {study.funnel ? <FunnelBar {...study.funnel} /> : study.metric && !study.proof && <p className="big">{study.metric}</p>}
          {study.proof ? <Proof {...study.proof}>{study.outcome}</Proof> : !study.funnel && <p><b>{study.outcome}</b></p>}
          {study.jersey && <Jersey />}
          {study.fares && <Fares />}
          {study.link && <Go href={study.link.href}>{study.link.label}</Go>}
          {study.image && (
            <>
              <img className="photo" src={assetUrl(study.image.src)} width="1280" height={study.image.height} alt={study.image.alt} />
              <p className="note">{study.image.note} {study.image.credit}</p>
            </>
          )}
        </header>
        <section className="sec role green" data-color="green">
          <h2>{problem}</h2>
          <p>{study.challenge}</p>
        </section>
        {study.decision && (
          <section className="sec role green" data-color="green">
            <h2>The decision</h2>
            <p className="call">{study.decision[0]}</p>
            <p>{study.decision[1]}</p>
          </section>
        )}
        <section className="sec role green" data-color="green">
          <h2>{work}</h2>
          <ul className="points">{study.approach.map((item) => <li key={item}>{item}</li>)}</ul>
          {!study.learnings && next}
        </section>
        {study.learnings && (
          <section className="sec role green" data-color="green">
            <h2>What I learned</h2>
            {Array.isArray(study.learnings)
              ? <ul className="points">{study.learnings.map(([insight, why]) => <li key={insight}><b>{insight}</b> {why}</li>)}</ul>
              : <p>{study.learnings}</p>}
            {!study.meaning && next}
          </section>
        )}
        {study.meaning && (
          <section className="sec role green" data-color="green">
            <h2>{study.meaning.title}</h2>
            <p>{study.meaning.text}</p>
            {next}
          </section>
        )}
      </article>
    </main>
  );
}

export function getStaticPaths() {
  return { paths: caseStudies.map(({ slug }) => ({ params: { slug } })), fallback: false };
}

export function getStaticProps({ params }) {
  const index = caseStudies.findIndex((study) => study.slug === params.slug);
  return {
    props: {
      study: caseStudies[index],
      nextStudy: caseStudies[index + 1] || null,
    },
  };
}
