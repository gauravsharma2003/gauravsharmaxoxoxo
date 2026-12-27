import assetUrl from "./asset-url";

// "months" sets the width of a step on the career path. "number" is the one result to remember, "about" says that it is not exact, and "result" explains it.
const experienceData = [
  {
    id: "paytm",
    // Official Paytm press-kit asset: https://ir.paytm.com/press-kit
    icon: assetUrl("/assets/images/paytm-logo.png"),
    iconSize: [936, 714],
    organization: "Paytm",
    position: "Associate Product Manager",
    date: "September 2026 to now",
    months: 4,
    about: true,
    number: "90%",
    result: "of daily problems after a booking, such as flight disruptions, are resolved by an automation that I built with AI.",
    intro:
      "The automation takes care of the ticket, and updates the traveller by email and WhatsApp, without our support team.",
    points: [
      "I own Checkin, a new Paytm Travel app that we're still building. You talk, and an AI agent takes you from finding a trip to a booked ticket, for flights, hotels, buses and trains.",
      "For Checkin, I'm building the personalisation algorithm, and I run the roadmap, the UX and the AI evals. I listed 189 bugs in the voice agent. They're all fixed, by our engineers and with some pull requests of my own.",
      "I'm also building natural language search for all of Paytm Travel, so people can search in their own words.",
      "AI pipelines for travel inspiration are in the works too, to turn people who are just exploring into people who book.",
      "And I'm building MCP servers that bring travel booking to Muse, ChatGPT, Grok and Claude.",
    ],
    links: [["/case-studies/how-people-book-flights", "How people book flights"]],
    website: "https://paytm.com/",
  },
  {
    id: "times-internet-apm",
    icon: assetUrl("/assets/images/times-internet-logo.png"),
    iconSize: [480, 138],
    organization: "Times Internet",
    position: "Associate Product Manager",
    date: "June 2026 to August 2026",
    months: 3,
    number: "+50%",
    result: "web video revenue, after AI started to match each video with the right articles.",
    intro:
      "I led product work across TOI One, ET Markets and ET News, and built AI products for content, conversations and editorial automation.",
    website: "https://timesinternet.in",
  },
  {
    id: "times-internet-consultant",
    icon: assetUrl("/assets/images/times-internet-logo.png"),
    iconSize: [480, 138],
    organization: "Times Internet",
    position: "Associate Product Consultant",
    date: "September 2025 to June 2026",
    months: 9,
    number: "18% to 65%",
    result: "is the rise in players who finish the daily game in the TOI App and come back the next day, in eight months.",
    intro: "I also built Defence HQ, a live map of the world's conflicts. The first estimate was two months. I built it in three days, and it was live in seven.",
    picture: { href: "/case-studies/defence-hq", src: "/assets/images/defence-hq-tile.webp", alt: "Read the Defence HQ story", credit: "© MapTiler © OpenStreetMap contributors" },
    points: [
      "Built the AI pipelines behind a daily newsletter for about 2\u00a0million people. A full day of work for three people became 20\u00a0minutes of review.",
      "Built the TOI Simulation Room, an AI game engine. Work that took months now takes days.",
    ],
    links: [["/case-studies/toi-app-games-funnel-optimization", "Read the games story"]],
    website: "https://timesinternet.in",
  },
  {
    id: "times-internet-intern",
    icon: assetUrl("/assets/images/times-internet-logo.png"),
    iconSize: [480, 138],
    organization: "Times Internet",
    position: "Product Management Intern",
    date: "July 2024 to September 2025",
    months: 14,
    number: "+13%",
    result: "overall app retention, with help from the games section that I ran in the TOI App.",
    intro: "I set up the product tracking, so we could see where people dropped off, and built a pop-up manager that made ads less intrusive.",
    links: [["/case-studies/consumer-app-retention", "Read the retention story"]],
    website: "https://timesinternet.in",
  },
];

export default experienceData;
