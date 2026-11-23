import Link from "next/link";
import assetUrl from "../../asset-url";
import {
  GallerySection,
  SubHeader,
  SkillsSection,
  Animatify,
  SEO,
} from "../../components";

export default function About() {
  return (
    <div className="w-full pt-4 h-fit">
      <SEO
        title="About Gaurav Sharma | Associate Product Manager at Paytm"
        desc="Gaurav Sharma is an Associate Product Manager at Paytm with two years of product experience across Paytm and Times Internet. B.Tech in Information Technology, completed in 2026."
        img="public/assets/images/seo/about.webp"
        isProfile
      />
      <Animatify>
        <div className="px-6 sm:px-10 md:px-20 lg:px-32 pb-12 pt-16 md:pt-24">
          <div className="md:grid md:grid-cols-[minmax(0,1fr)_minmax(14rem,0.45fr)] md:items-center gap-10 max-w-screen-xl mx-auto border-t border-lightBgSecondaryColorTranslucent dark:border-bgSecondaryColor pt-6 md:pt-8">
            <div>
              <div className="relative z-10">
                <p className="text-xs md:text-sm uppercase tracking-[0.22em] text-pink">Associate Product Manager / Paytm</p>
                <h1 className="mt-4 font-secondary text-[clamp(2.5rem,5vw,4.75rem)] leading-[1.06] tracking-[-0.035em] text-lightTextColor dark:text-white">
                  Gaurav Sharma
                </h1>
                <p className="block mt-7 max-w-2xl text-base md:text-lg leading-relaxed text-lightTextColor dark:text-white">
                  I’m an Associate Product Manager at Paytm, where I turn customer needs and
                  business goals into product decisions teams can ship. Before Paytm, I worked
                  on consumer products at Times Internet. I bring two years of product experience
                  across both organizations, from discovery and prioritization through delivery.
                  I completed my B.Tech in Information Technology in 2026, giving me the
                  engineering fluency to work closely with technical teams while keeping the
                  focus on users and measurable outcomes.
                </p>

                <Link href="/resume">
                  <a
                    className={`inline-block mt-8 w-full md:w-fit text-center md:text-left md:mr-4 px-8 py-2 text-xl border-lightTextColor dark:border-white border-2 bg-lightTextColor dark:bg-white text-white dark:text-bgColor rounded-xl transition shadow-none hover:shadow-xl hover:scale-105`}
                  >
                    Check out Resume
                  </a>
                </Link>
              </div>
            </div>
            <div className="hidden md:block">
              <img
                src={assetUrl("/assets/images/seo/gaurav.webp")}
                alt="Portrait of Gaurav Sharma"
                decoding="async"
                className="w-full mx-auto shadow-2xl rounded-xl"
              />
            </div>
          </div>
        </div>
        <SubHeader title="Why hire me?" headingLevel={2} eyebrow="How I work / Portfolio" caption="AI product thinking, measurable automation, and the judgment to turn new capabilities into useful experiences." />
        <SkillsSection />
      </Animatify>
    </div>
  );
}
