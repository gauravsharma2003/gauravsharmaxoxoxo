import Link from "next/link";
import SEO from "../../components/SEO";
import CareerPath from "../../components/CareerPath";
import Mark from "../../components/Mark";
import Go from "../../components/Go";
import assetUrl from "../../asset-url";
import experienceData from "../../experience-data";

export default function Experience() {
  return (
    <main id="main" tabIndex="-1">
      <SEO
        title="Experience and Resume | Gaurav Sharma, Associate Product Manager"
        desc="Gaurav Sharma’s product management experience at Paytm and Times Internet: voice AI agents, MCPs, evals, retention and funnels. Includes his resume."
      />
      <section className="sec hero blue" data-color="blue">
        <h1>My experience, so far</h1>
        <p>I started as an intern at Times Internet. Now, at Paytm, <Mark>I own the roadmap</Mark> for an app where an AI agent books your trip by voice.</p>
        <CareerPath />
        <Go href={assetUrl("/assets/resume/Gaurav.pdf")} download="Gaurav-Sharma-Resume.pdf">Download my resume (PDF)</Go>
      </section>

      {experienceData.map(({ id, icon, iconSize, organization, position, date, lead, about, number, result, intro, picture, points, website, links = [] }, index) => (
        <section className="sec role blue" data-color="blue" key={id} id={id}>
          {organization !== experienceData[index - 1]?.organization && (
            <a className={organization === "Paytm" ? "logo full" : "logo"} href={website} target="_blank" rel="noopener">
              <img src={icon} width={iconSize[0]} height={iconSize[1]} alt={`${organization} website`} loading="lazy" decoding="async" />
            </a>
          )}
          <h2>{position}, {organization}</h2>
          <p className="note">{date}</p>
          {lead && <p>{lead}</p>}
          <p className="big">{about && <small>About </small>}{number}</p>
          <p className="result">{result}</p>
          {intro && <p>{intro}</p>}
          {picture && (
            <Link href={picture.href} prefetch={false}>
              <a className="shot"><img className="photo" src={assetUrl(picture.src)} width="1600" height="1000" alt={picture.alt} loading="lazy" decoding="async" /><small className="credit">{picture.credit}</small></a>
            </Link>
          )}
          {points && <ul className="points">{points.map((point) => <li key={point}>{point}</li>)}</ul>}
          {links.map(([href, label]) => <Go key={href} href={href}>{label}</Go>)}
        </section>
      ))}

      <section className="sec blue" data-color="blue">
        <h2>Education</h2>
        <p>B.Tech in Information Technology, Guru Gobind Singh Indraprastha University, 2022 to 2026. I started in product in July 2024, while I was still studying. I also led my college&rsquo;s innovation council, for students who had an idea and needed a first step.</p>
      </section>
      <section className="sec blue" data-color="blue">
        <h2>Awards and nice moments</h2>
        <p>In November 2026, I got the <Mark>Rising Star Award</Mark> at Paytm Travel. The note says that my &ldquo;agility and hands-on problem-solving&rdquo; help me &ldquo;turn insights into execution.&rdquo;</p>
        <img className="photo" src={assetUrl("/assets/images/rising-star-paytm.webp")} width="1200" height="997" loading="lazy" decoding="async" alt="Paytm Rising Star award card for Gaurav Sharma, Associate Product Manager, with his photo and a short note about his work" />
        <ul className="points">
          <li>An earlier Rising Star Award, at The Times of India, 2024</li>
          <li>Terrific Team Award, at The Times of India, 2026</li>
          <li>Top 10 of 3,000 teams, CodeForCause 2.0 hackathon</li>
        </ul>
      </section>
      <section className="sec blue" data-color="blue">
        <h2>Tools I reach for</h2>
        <p><Mark>Claude Code,</Mark> when it&rsquo;s quicker to build the idea than to explain it. MCP servers, to connect AI agents to the tools they need. Langfuse, to see what an agent really did, and Cekura, to test it before people talk to it.</p>
        <p>For answers: SQL, GA4, Metabase, Looker Studio and Microsoft Clarity. To get everyone on the same page: Figma and Jira.</p>
        <Go href="/case-studies">Read my case studies</Go>
      </section>
    </main>
  );
}
