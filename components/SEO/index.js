import Head from "next/head";
import { useRouter } from "next/router";
import assetUrl from "../../asset-url";

const parents = { "case-studies": "Case studies", projects: "Projects" };

export default function SEO({ title, desc, isProfile = false, isArticle = false }) {
  const router = useRouter();
  const siteUrl = "https://gauravsharma.cc";
  const path = router.asPath.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
  const canonicalUrl = `${siteUrl}${path}`;
  const [parent, child] = path.slice(1).split("/");
  const personId = `${siteUrl}/#gaurav-sharma`;
  // Each page has its own card from scripts/share-cards.py. The route gives the name, because a visitor can change the address.
  const card = router.pathname.replace(/\[(\w+)\]/, (_, key) => router.query[key]).slice(1).replace("/", "-") || "home";
  const imageUrl = `${siteUrl}${assetUrl(`/assets/images/share/${card}.jpg`)}`;
  const description =
    desc ||
    "Gaurav Sharma is a product professional in India building user-focused digital products through product strategy, data, and execution.";
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: "Gaurav Sharma",
        url: `${siteUrl}/about`,
        image: `${siteUrl}${assetUrl("/assets/images/portrait.webp")}`,
        jobTitle: "Associate Product Manager",
        homeLocation: { "@type": "Place", name: "Delhi, India" },
        worksFor: { "@type": "Organization", name: "Paytm", url: "https://paytm.com/" },
        sameAs: [
          "https://www.linkedin.com/in/gauravsharma2003/",
          "https://github.com/gauravsharma2003",
          "https://x.com/Gauravxoxoxo",
          "https://substack.com/@gauravxo",
        ],
        alumniOf: { "@type": "CollegeOrUniversity", name: "Guru Gobind Singh Indraprastha University" },
      },
      {
        "@type": isProfile ? "ProfilePage" : "WebPage",
        "@id": canonicalUrl,
        url: canonicalUrl,
        name: title,
        description,
        isPartOf: { "@id": `${siteUrl}/#website` },
        ...(isProfile && { mainEntity: { "@id": personId } }),
      },
      ...(isArticle
        ? [{ "@type": "Article", headline: title.split(" | ")[0], description, image: imageUrl, author: { "@id": personId }, mainEntityOfPage: { "@id": canonicalUrl } }]
        : []),
      ...(child
        ? [{
            "@type": "BreadcrumbList",
            itemListElement: [["Home", "/"], [parents[parent], `/${parent}`], [title.split(" | ")[0], path]].map(([name, to], index) => ({
              "@type": "ListItem", position: index + 1, name, item: `${siteUrl}${to}`,
            })),
          }]
        : []),
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: "Gaurav Sharma",
        url: `${siteUrl}/`,
      },
    ],
  };

  return (
    <Head>
      <title>{title}</title>
      <meta
        name="viewport"
        content="width=device-width, initial-scale=1"
      />
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <meta name="robots" content="index,follow,max-image-preview:large" />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content={isArticle ? "article" : "website"} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content="Gaurav Sharma" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={imageUrl} />
      <meta itemProp="image" content={imageUrl} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={title.split(" | ")[0]} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </Head>
  );
}
