import SEO from "../components/SEO";
import Portrait from "../components/Portrait";
import Mark from "../components/Mark";
import Go from "../components/Go";
import CareerPath from "../components/CareerPath";
import FunnelBar from "../components/FunnelBar";
import MusicBars from "../components/MusicBars";
import AppStack from "../components/AppStack";
import Skies from "../components/Skies";
import CopyEmail from "../components/CopyEmail";
import Socials from "../components/Socials";
import caseStudies from "../case-study-data";
import assetUrl from "../asset-url";

const games = caseStudies.find(({ funnel }) => funnel);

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
          <p>I&apos;m an Associate Product Manager at Paytm, building <Mark>AI agents that book your tickets while you just talk</Mark>.</p>
          <p>I&apos;ve spent two years in product, first on news and now on travel. I listen to people, find what gets in their way, and stay until it&apos;s fixed. Sometimes that means building the final version myself.</p>
          <div className="gos">
            <Go href="mailto:sharmagauravxo@gmail.com">Say hi by email</Go>
            <Go href={assetUrl("/assets/resume/Gaurav.pdf")} download="Gaurav-Sharma-Resume.pdf">Download my resume</Go>
          </div>
        </section>

        <section className="sec blue" data-color="blue" id="experience">
          <h2>Experience</h2>
          <p>At Paytm, I&apos;m building Checkin, a travel app where you go from finding a trip to a booked ticket by voice, <Mark>without touching the screen once</Mark>. It&apos;s still in development, and I run its evals, which is a polite way of saying that I look for its mistakes before travellers find them. I&apos;m also building MCPs, so you&apos;ll be able to book from Claude, ChatGPT, Grok and Muse.</p>
          <p>Before that, I went from intern to APM at Times Internet. I took Defence HQ, an AI platform that tracks conflicts on a live map, from idea to launch, and I built it myself. I also built the AI pipelines behind a newsletter for about 2 million people. What took three people a full day now takes <Mark>20 minutes to review</Mark>.</p>
          <CareerPath />
          <div className="gos">
            <Go href="/experience">See my full experience</Go>
            <Go href="/case-studies/defence-hq">Read the Defence HQ story</Go>
          </div>
        </section>

        <section className="sec green" data-color="green" id="case-studies">
          <h2>Case studies</h2>
          <p>Six short stories from my time in news: the problem, what I did, and what came of it. In this one, people found the games in the Times of India app, but <Mark>most never started one</Mark>.</p>
          <FunnelBar {...games.funnel} />
          <div className="gos">
            <Go href={`/case-studies/${games.slug}`}>Read this story</Go>
            <Go href="/case-studies">See all six case studies</Go>
          </div>
        </section>

        <section className="sec pink" id="outside-work">
          <h2>Outside work</h2>
          <div className="part pink" data-color="pink">
            <p>I listen to a lot of music, and <Mark>I make some of my own</Mark>. Go on, play something. These notes all get along.</p>
            <MusicBars />
            <Go href="/about">About me, and how I work</Go>
          </div>
          <div className="part blue" data-color="blue">
            <p>I like taking pictures of skies and clouds, and I wanted to know <Mark>when a good one was coming</Mark>. So I built Skying to tell me. These four are mine.</p>
            <Skies />
            <Go href="/projects/skying">See how Skying knows</Go>
          </div>
          <div className="part orange" data-color="orange">
            <p>When something in my day could be easier, I like to <Mark>build a small app for it</Mark>. Wavify blends one song into the next, like a DJ. This Day That Year has a story from history for every date.</p>
            <AppStack />
            <div className="gos">
              <Go href="/projects/wavify">Hear Wavify blend two songs</Go>
              <Go href="/projects">See all my apps</Go>
            </div>
          </div>
        </section>

        <section className="sec ink" data-color="ink" id="contact">
          <h2>Say hello</h2>
          <p>Hiring, building something, or just found a great song? <Mark>I&apos;d love to hear from you</Mark>. I&apos;m based in Delhi.</p>
          <CopyEmail />
          <p>You&apos;ll also find me here.</p>
          <Socials />
        </section>
      </main>
    </>
  );
}
