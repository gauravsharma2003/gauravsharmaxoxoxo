import Link from "next/link";
import SEO from "../../components/SEO";
import Mark from "../../components/Mark";
import { WithArrow } from "../../components/Go";
import { Shirt } from "../../components/Jersey";
import { FarePair } from "../../components/Fares";
import assetUrl from "../../asset-url";
import caseStudies from "../../case-study-data";

const Tiles = ({ studies, Title }) => (
  <div className="tiles">
    {studies.map(({ slug, picture, image, jersey, fares, metric, funnel, title, tile, summary }) => (
      <Link href={`/case-studies/${slug}`} key={slug} prefetch={false}>
        <a className="tile">
          {picture && <><img src={assetUrl(picture)} width="1600" height="1000" alt={image.alt} /><small className="credit">{image.credit}</small></>}
          {jersey && <Shirt />}
          {fares && <FarePair />}
          {metric && <strong>{metric.replace(" → ", " to ")}</strong>}
          {funnel && <i className="meter" style={{ "--from": funnel.from, "--to": funnel.to }} />}
          <Title><WithArrow text={title} /></Title>
          <p>{tile || summary}</p>
        </a>
      </Link>
    ))}
  </div>
);

export default function CaseStudies() {
  return (
    <main id="main" tabIndex="-1">
      <SEO
        title="Product Management Case Studies | Gaurav Sharma"
        desc="Product case studies by Gaurav Sharma: Defence HQ, the Times of India App games, how people book flights at Paytm, an IPL game that failed, and more."
      />
      <section className="sec hero green" data-color="green">
        <h1>Product case studies</h1>
        <p>Eight pieces of work from Paytm and Times Internet, including one that failed. Each one is a short read: <Mark>the problem, what I did, and what I learned.</Mark></p>
        <Tiles studies={caseStudies.slice(0, 5)} Title="h2" />
      </section>
      <section className="sec green" data-color="green">
        <h2>Bigger team projects</h2>
        <p>Larger changes at Times Internet, made together with other teams.</p>
        <Tiles studies={caseStudies.slice(5)} Title="h3" />
      </section>
    </main>
  );
}
