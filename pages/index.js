import Link from "next/link";
import SEO from "../components/SEO";
import Portrait from "../components/Portrait";
import Mark from "../components/Mark";
import Go, { Arrow } from "../components/Go";
import Voice from "../components/Voice";
import Proof from "../components/Proof";
import FunnelBar from "../components/FunnelBar";
import MusicBars from "../components/MusicBars";
import AppStack from "../components/AppStack";
import Skies from "../components/Skies";
import CopyEmail from "../components/CopyEmail";
import Socials from "../components/Socials";
import caseStudies from "../case-study-data";
import experienceData from "../experience-data";
import assetUrl from "../asset-url";

const games = caseStudies.find(({ funnel }) => funnel);
const defence = caseStudies.find(({ picture }) => picture);
const [paytm, timesInternet] = experienceData;

export default function Home() {
  return (
    <>
      <SEO
        title="Gaurav Sharma | Associate Product Manager at Paytm"
        desc="Hey, I’m Gaurav Sharma, an Associate Product Manager at Paytm. I own the roadmap for a voice AI travel app. See my experience, case studies and apps."
      />
      <Portrait />
      <main id="main" tabIndex="-1">
        <section className="sec hero ink" data-color="ink">
          <h1>Hey, I&rsquo;m Gaurav Sharma.</h1>
          <p>I&rsquo;m an Associate Product Manager at Paytm. <Mark>I own the roadmap for Checkin,</Mark> a new travel app where an AI agent books your trip by voice.</p>
          <p>I find out where people get stuck, decide what comes first, and stay until it&rsquo;s fixed. In one daily game, the share of players who finish and come back the next day went from 18% to 65%.</p>
          <div className="gos">
            <Go href="mailto:sharmagauravxo@gmail.com">Say hi by email</Go>
            <Go href={assetUrl("/assets/resume/Gaurav.pdf")} download="Gaurav-Sharma-Resume.pdf">Download my resume</Go>
          </div>
        </section>

        <section className="sec blue" data-color="blue" id="experience">
          <h2>Experience</h2>
          <p>Checkin is a Paytm Travel app that we&rsquo;re still building. You say where you want to go, and an AI agent <Mark>takes you all the way to a booked ticket.</Mark></p>
          <Voice />
          <p>I asked <Link href="/case-studies/how-people-book-flights" prefetch={false}><a>three people who travel a lot</a></Link> how they book. For them, price drives the search, but trust decides. So my priority is a first booking that is easy and feels safe. I write the requirements and shape the UX around that.</p>
          <p>I also run the agent&rsquo;s evals, which is a polite way of saying that I look for its mistakes before travellers find them. And I&rsquo;m working on a way to book straight from Claude, ChatGPT, Grok or Muse.</p>
          <Proof role={paytm} about number="90%" picture="cases" caption="Nine out of ten need no help from our support team.">
            of daily problems after a Paytm Travel booking, such as flight disruptions, are resolved by an automation that I built with AI. It takes care of the ticket, and updates the traveller by email and WhatsApp.
          </Proof>
          <Proof role={timesInternet} about number="2 million" picture="days" caption="Drawn to scale. One grey bar is one person&rsquo;s working day.">
            people get a daily newsletter that runs on an AI system that I built. A full day of work for three people became 20&nbsp;minutes of review.
          </Proof>
          <p>At Times Internet, where I started as an intern, I also used AI embeddings to match each video with the right articles. People watched for longer, more of them reached the second ad, and <Mark>web video revenue grew by 50%.</Mark></p>
          <Go href="/experience">See my full experience</Go>
        </section>

        <section className="sec green" data-color="green" id="case-studies">
          <h2>Case studies</h2>
          <p>Eight short stories from my work, including one failure. Let&rsquo;s start with the daily game in the Times of India App. Most players didn&rsquo;t come back. <Mark>We fixed the leaks first</Mark> and brought in new players last, so growth had to wait.</p>
          <FunnelBar {...games.funnel} />
          <Go href={`/case-studies/${games.slug}`}>Read the games story</Go>
          <p className="next">Then there&rsquo;s Defence HQ, a live map of the world&rsquo;s conflicts. The first estimate was two months. I built it in three days, it was live in seven, and <Mark>readers stay 2.5 times as long</Mark> as with a normal article.</p>
          <Link href={`/case-studies/${defence.slug}`} prefetch={false}>
            <a className="tile">
              <img src={assetUrl(defence.picture)} width="1600" height="1000" alt={defence.image.alt} loading="lazy" decoding="async" />
              <small className="credit">{defence.image.credit}</small>
              <h3>Defence HQ <Arrow /></h3>
              <p>{defence.summary}</p>
            </a>
          </Link>
          <Go href="/case-studies">See all eight stories</Go>
        </section>

        <section className="sec pink" id="outside-work">
          <h2>Outside work</h2>
          <div className="part pink" data-color="pink">
            <p>I listen to a lot of music, and <Mark>I make some of my own.</Mark> Go on, play something. These notes all get along.</p>
            <MusicBars />
            <Go href="/about">About me, and how I work</Go>
          </div>
          <div className="part blue" data-color="blue">
            <p>I like taking pictures of skies and clouds, and I wanted to know <Mark>when a good one was coming.</Mark> So I built Skying to tell me. I took these four.</p>
            <Skies />
            <Go href="/projects/skying">See how Skying knows</Go>
          </div>
          <div className="part orange" data-color="orange">
            <p>In my free time, I like to <Mark>build small apps.</Mark> Wavify blends one song into the next, like a DJ. This Day That Year has a story from history for every date.</p>
            <AppStack />
            <Go href="/projects">See all my apps</Go>
          </div>
        </section>

        <section className="sec ink" data-color="ink" id="contact">
          <h2>Say hello</h2>
          <p>Hiring, building something, or just found a great song? <Mark>I&rsquo;d love to hear from you.</Mark> I&rsquo;m based in Delhi.</p>
          <CopyEmail />
          <p>You&rsquo;ll also find me here.</p>
          <Socials />
        </section>
      </main>
    </>
  );
}
