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
        desc="Hey, I'm Gaurav Sharma, an Associate Product Manager at Paytm. I build voice AI agents for travel. See my experience, case studies, music and apps."
      />
      <Portrait />
      <main id="main" tabIndex="-1">
        <section className="sec hero ink" data-color="ink">
          <h1>Hey, I&apos;m Gaurav Sharma.</h1>
          <p>I&apos;m an Associate Product Manager at Paytm, building <Mark>AI agents that book your tickets</Mark> while you just talk.</p>
          <p>I live in Delhi, and I&apos;ve spent two years in product, starting as an intern. I listen to people, find what gets in their way, and stay until it&apos;s fixed. Sometimes that means building the final version myself.</p>
          <div className="gos">
            <Go href="mailto:sharmagauravxo@gmail.com">Say hi by email</Go>
            <Go href={assetUrl("/assets/resume/Gaurav.pdf")} download="Gaurav-Sharma-Resume.pdf">Download my resume</Go>
          </div>
        </section>

        <section className="sec blue" data-color="blue" id="experience">
          <h2>Experience</h2>
          <p>At Paytm, I&apos;m building Checkin. You say where you want to go, and an AI agent <Mark>takes you all the way to a booked ticket.</Mark></p>
          <Voice />
          <p>I also run its evals, which is a polite way of saying that I look for its mistakes before travellers find them. I&apos;m also working on a way to book straight from Claude, ChatGPT, Grok or Muse.</p>
          <Proof role={paytm} about number="90%" picture="cases" caption="Nine out of ten need no help from our support team.">
            of daily problems after a booking, such as flight disruptions, are resolved by an automation that I built with AI. It takes care of the ticket, and updates the traveller by email and WhatsApp.
          </Proof>
          <Proof role={timesInternet} about number="2 million" picture="days" caption="Drawn to scale. One grey bar is one person&apos;s working day.">
            people get a daily newsletter that runs on AI pipelines that I built. A full day of work for three people became 20&nbsp;minutes of review.
          </Proof>
          <Go href="/experience">See my full experience</Go>
        </section>

        <section className="sec green" data-color="green" id="case-studies">
          <h2>Case studies</h2>
          <p>Eight short stories from my work, including one failure. Let&apos;s start with a live map of the world&apos;s conflicts. The first estimate was two months. <Mark>I built it in three days.</Mark></p>
          <Link href={`/case-studies/${defence.slug}`} prefetch={false}>
            <a className="tile">
              <img src={assetUrl(defence.picture)} width="1600" height="1000" alt={defence.image.alt} loading="lazy" decoding="async" />
              <small className="credit">{defence.image.credit}</small>
              <h3>Defence HQ <Arrow /></h3>
              <p>{defence.summary}</p>
            </a>
          </Link>
          <p className="next">In this one, people tried the games in the Times of India App, but <Mark>most didn&apos;t come back.</Mark></p>
          <FunnelBar {...games.funnel} />
          <div className="gos">
            <Go href={`/case-studies/${games.slug}`}>Read the games story</Go>
            <Go href="/case-studies">See all eight</Go>
          </div>
        </section>

        <section className="sec pink" id="outside-work">
          <h2>Outside work</h2>
          <div className="part pink" data-color="pink">
            <p>I listen to a lot of music, and <Mark>I make some of my own.</Mark> Go on, play something. These notes all get along.</p>
            <MusicBars />
            <Go href="/about">About me, and how I work</Go>
          </div>
          <div className="part blue" data-color="blue">
            <p>I like taking pictures of skies and clouds, and I wanted to know <Mark>when a good one was coming.</Mark> So I built Skying to tell me. These four are mine.</p>
            <Skies />
            <Go href="/projects/skying">See how Skying knows</Go>
          </div>
          <div className="part orange" data-color="orange">
            <p>When something in my day could be easier, I like to <Mark>build a small app for it.</Mark> Wavify blends one song into the next, like a DJ. This Day That Year has a story from history for every date.</p>
            <AppStack />
            <Go href="/projects">See all my apps</Go>
          </div>
        </section>

        <section className="sec ink" data-color="ink" id="contact">
          <h2>Say hello</h2>
          <p>Hiring, building something, or just found a great song? <Mark>I&apos;d love to hear from you.</Mark> I&apos;m based in Delhi.</p>
          <CopyEmail />
          <p>You&apos;ll also find me here.</p>
          <Socials />
        </section>
      </main>
    </>
  );
}
