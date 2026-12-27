import Link from "next/link";
import SEO from "../../components/SEO";
import Mark from "../../components/Mark";
import caseStudies from "../../case-study-data";

export default function CaseStudies() {
  return (
    <main id="main" tabIndex="-1">
      <SEO
        title="Product Management Case Studies | Gaurav Sharma"
        desc="Product case studies by Gaurav Sharma: Defence HQ, the Times of India App games funnel, app retention, homepage redesign, personalisation and ET Markets."
      />
      <section className="sec hero green" data-color="green">
        <h1>Product case studies</h1>
        <p>Six pieces of work from my time at Times Internet. Each one is a short read: <Mark>the problem, what I did, and what came of it</Mark>.</p>
        <div className="tiles">
          {caseStudies.map(({ slug, metric, title, summary }) => (
            <Link href={`/case-studies/${slug}`} key={slug} prefetch={false}>
              <a className="tile">
                {metric && <strong>{metric.replace(" → ", " to ")}</strong>}
                <h2>{title}</h2>
                <p>{summary}</p>
              </a>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
