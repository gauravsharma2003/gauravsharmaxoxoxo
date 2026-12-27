import SEO from "../../components/SEO";
import Mark from "../../components/Mark";
import Go from "../../components/Go";
import assetUrl from "../../asset-url";
import experienceData from "../../experience-data";

// Makes each percentage bold, so that results are easy to find.
const boldNumbers = (text) => text.split(/(\d+%)/).map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part));

export default function Experience() {
  return (
    <main id="main" tabIndex="-1">
      <SEO
        title="Experience and Resume | Gaurav Sharma, Associate Product Manager"
        desc="Gaurav Sharma's product management experience at Paytm and Times Internet: voice AI agents, MCPs, evals, retention and funnels. Includes his resume."
      />
      <section className="sec hero blue" data-color="blue">
        <h1>My experience, so far</h1>
        <p>I started as an intern at Times Internet in July 2024, working on games in a news app. Today I&apos;m at Paytm, building <Mark>AI agents that book travel by voice</Mark>.</p>
        <p>When a team needs it, I also work as a forward deployed engineer. <Mark>I build the final version myself</Mark>, and it goes live. I&apos;ve done that at both Times Internet and Paytm. Defence HQ is one example.</p>
        <Go href={assetUrl("/assets/resume/Gaurav.pdf")} download="Gaurav-Sharma-Resume.pdf">Download my resume (PDF)</Go>
      </section>

      {experienceData.map(({ icon, iconSize, organization, position, date, intro, points, website, links = [] }, index) => (
        <section className="sec role blue" data-color="blue" key={position + organization}>
          {icon && organization !== experienceData[index - 1]?.organization && (
            <a className={organization === "Paytm" ? "logo full" : "logo"} href={website} target="_blank" rel="noopener">
              <img src={icon} width={iconSize[0]} height={iconSize[1]} alt={`${organization} website`} loading="lazy" decoding="async" />
            </a>
          )}
          <h2>{position}, {organization}</h2>
          <p className="note">{date}</p>
          <p>{boldNumbers(intro)}</p>
          <ul className="points">{points.map((point) => <li key={point}>{boldNumbers(point)}</li>)}</ul>
          <div className="gos">{links.map(([href, label]) => <Go key={href} href={href}>{label}</Go>)}</div>
        </section>
      ))}

      <section className="sec blue" data-color="blue">
        <h2>Education</h2>
        <p>B.Tech in Information Technology, Guru Gobind Singh Indraprastha University, 2022 to 2026. It means I can read the code, and write it when it&apos;s needed.</p>
      </section>
      <section className="sec blue" data-color="blue">
        <h2>Awards and nice moments</h2>
        <p>In November 2026, I got the <Mark>Rising Star award</Mark> at Paytm Travel. The note says that my &ldquo;agility and hands-on problem-solving&rdquo; help me &ldquo;turn insights into execution.&rdquo;</p>
        <img className="photo" src={assetUrl("/assets/images/rising-star-paytm.webp")} width="1200" height="997" loading="lazy" decoding="async" alt="Paytm Rising Star award card for Gaurav Sharma, Associate Product Manager, with his photo and a short note about his work" />
        <ul className="points">
          <li>My first Rising Star Award, at The Times of India in 2024, for best-performing new joiner.</li>
          <li>The Terrific Team Award at The Times of India in 2026, shared with a terrific team.</li>
          <li>Top 10 of 3,000 teams at the CodeForCause 2.0 hackathon.</li>
        </ul>
      </section>
      <section className="sec blue" data-color="blue">
        <h2>Tools I reach for</h2>
        <p><Mark>Claude Code</Mark>, when it&apos;s quicker to build the idea than to explain it. MCPs, to connect AI agents to the tools they need. Langfuse, to see what an agent really did, and Cekura, to test it before people talk to it.</p>
        <p>The classics still get plenty of use: SQL, GA4, Metabase, Looker Studio and Microsoft Clarity for answers, and Figma and Jira to get everyone on the same page.</p>
        <Go href="/case-studies">Read my product case studies</Go>
      </section>
    </main>
  );
}
