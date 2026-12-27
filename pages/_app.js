import { useEffect, useRef } from "react";
import Head from "next/head";
import Link from "next/link";
import Footer from "../components/Footer";
import useClickSounds from "../components/clickSounds";
import assetUrl from "../asset-url";
import "../styles/globals.css";

export default function MyApp({ Component, pageProps, router }) {
  const isHome = router.pathname === "/";

  // Gives the page the color of the section in the middle of the screen.
  useEffect(() => {
    const sections = [...document.querySelectorAll("[data-color]")];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) target.toggleAttribute("data-near", isIntersecting);
        const current = sections.filter((section) => section.hasAttribute("data-near")).pop();
        if (current) document.documentElement.dataset.now = current.dataset.color;
      },
      { rootMargin: "-38% 0px -46% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [router.asPath]);

  // After a page change, the keyboard and the screen reader start at the new content.
  const firstPage = useRef(true);
  useEffect(() => {
    if (!firstPage.current) document.getElementById("main").focus({ preventScroll: true });
    firstPage.current = false;
  }, [router.asPath]);

  useClickSounds();

  return (
    <>
      <Head>
        <link rel="icon" type="image/png" sizes="192x192" href={assetUrl("/assets/images/favicon-portrait.png")} />
        <link rel="preload" href={assetUrl("/assets/fonts/Onest-latin.woff2")} as="font" type="font/woff2" crossOrigin="anonymous" />
        <style dangerouslySetInnerHTML={{ __html: `@font-face { font-family: Onest; src: url("${assetUrl("/assets/fonts/Onest-latin.woff2")}") format("woff2"); font-weight: 400 600; font-display: swap; }` }} />
      </Head>
      <a className="skip" href="#main">Skip to content</a>
      <div className={isHome ? "page home" : "page"}>
        <header className="bar">
          <Link href="/" prefetch={false}>
            <a className="brand">
              {!isHome && <img src={assetUrl("/assets/images/portrait.webp")} width="36" height="36" alt="" />}
              Gaurav Sharma
            </a>
          </Link>
        </header>
        <Component {...pageProps} />
        <Footer />
      </div>
    </>
  );
}
