import SEO from "../../components/SEO";
import Mark from "../../components/Mark";
import Go from "../../components/Go";
import assetUrl from "../../asset-url";

export default function About() {
  return (
    <main id="main" tabIndex="-1">
      <SEO
        title="About Gaurav Sharma | Associate Product Manager at Paytm"
        desc="Gaurav Sharma is an Associate Product Manager at Paytm, two years into product. He makes music, photographs clouds and builds small apps."
        isProfile
      />
      <section className="sec hero pink" data-color="pink">
        <h1>A little more about me</h1>
        <p>I&rsquo;m Gaurav. I studied Information Technology, found out that <Mark>I liked the people side of software</Mark> as much as the code, and ended up in product. Now I&rsquo;m at Paytm, building AI agents that book travel by voice.</p>
        <p>I live in Delhi. So far I&rsquo;ve worked close to home, in Noida and Gurgaon.</p>
        <img className="photo" src={assetUrl("/assets/images/seo/gaurav.webp")} width="1000" height="1000" alt="Gaurav Sharma sits by a window with a phone and a laptop" />
      </section>
      <section className="sec blue" data-color="blue">
        <h2>What I&rsquo;m like to work with</h2>
        <p>I ask a lot of questions, mostly &ldquo;who is this for?&rdquo; and &ldquo;how will we know it worked?&rdquo; I like to <Mark>look at the data early,</Mark> and if it says I&rsquo;m wrong, I change my mind.</p>
        <p>I&rsquo;ve been wrong, too. We once rushed out an IPL game without asking if our players would like it. It failed, and a player told us why.</p>
        <p>I&rsquo;m also easy to reach. Send me a message, and I&rsquo;ll get back to you.</p>
        <Go href="/experience">See my full experience</Go>
      </section>
      <section className="sec pink" data-color="pink">
        <h2>Music</h2>
        <p>I listen to a lot of music, and I make some too. It even finds its way into my code: <Mark>two of the apps I&rsquo;ve built are music players.</Mark> Geet-Ify came first. Wavify is the newer one, and it blends songs like a DJ.</p>
        <Go href="/projects/wavify">Hear Wavify blend two songs</Go>
      </section>
      <section className="sec blue" data-color="blue">
        <h2>Clouds</h2>
        <p>I keep taking pictures of clouds. <Mark>This one looked back at me.</Mark></p>
        <img className="photo" src={assetUrl("/assets/images/skies/eyes.webp")} width="1200" height="750" alt="Two orange gaps in dark evening clouds look like a pair of eyes" loading="lazy" decoding="async" />
        <p>I also built Skying, an app that tells me when the next good sky is coming.</p>
        <Go href="/projects/skying">See how Skying knows</Go>
      </section>
      <section className="sec orange" data-color="orange">
        <h2>Small apps</h2>
        <p>I still love to program in my free time. It usually starts with something small that bothers me. <Mark>Then I build an app for it.</Mark></p>
        <Go href="/projects">See the apps I&rsquo;ve built</Go>
      </section>
    </main>
  );
}
