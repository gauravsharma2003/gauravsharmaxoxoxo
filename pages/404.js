import Head from "next/head";
import Go from "../components/Go";

export default function NotFound() {
  return (
    <main id="main" tabIndex="-1">
      <Head>
        <title>Page not found | Gaurav Sharma</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="noindex" />
      </Head>
      <section className="sec hero pink" data-color="pink">
        <h1>This page took a wrong turn</h1>
        <p>It moved, or it never existed. Either way, it&rsquo;s not your fault. The home page is a good place to start again.</p>
        <Go href="/">Take me home</Go>
      </section>
    </main>
  );
}
