import assetUrl from "./asset-url";

// "months" sets the width of a step on the career path. "lead" says what I own there, "number" is the one result to remember, "about" says that it is not exact, and "result" explains it.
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
    lead: "I own the roadmap for Checkin, a new Paytm Travel app that we’re still building. You talk, and an AI agent takes you from finding a trip to a booked ticket, for flights, hotels, buses and trains. I write the requirements, shape the UX and run the AI evals, and I work with our engineers to build it.",
    about: true,
    number: "90%",
    result: "of daily problems after a Paytm Travel booking, such as flight disruptions, are resolved by an automation that I built with AI.",
    intro:
      "The automation takes care of the ticket, and updates the traveller by email and WhatsApp, without our support team.",
    points: [
      "I asked three people who travel a lot how they book. Price drives their search, but trust decides. So my priority is a first booking that is easy and feels safe.",
      "I listed 189 bugs in Checkin’s voice agent. I fixed some with my own pull requests, and our engineers fixed the rest.",
      "I’m building a personalisation algorithm for Checkin, natural language search for all of Paytm Travel, and AI pipelines for travel inspiration, so people who are just looking around find a trip to book.",
      "And I’m building MCP servers that bring travel booking to Muse, ChatGPT, Grok and Claude.",
      "When a team needs it, I work as a forward deployed engineer: I build the final version myself, and it goes live. I did that at Times Internet too.",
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
    lead: "This was my third role at Times Internet, where I started as an intern in July 2024. I owned the requirements, roadmap priorities and success metrics, and worked on them with engineering, editorial and business.",
    number: "+50%",
    result: "web video revenue, after I used AI embeddings to match each video with the right articles.",
    intro: "Better matches raised the average view duration. So more people reached the second ad, in the middle of the video, and that raised the revenue.",
    points: [
      "I led the work on discovery and personalisation across TOI One (Times of India), ET Markets and ET News, to keep the readers we were losing on their very first day.",
    ],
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
    result: "of players finish the daily game in the Times of India (TOI) App and come back the next day, before and after eight months of work.",
    intro: "I also built Defence HQ, a live map of the world’s conflicts. The first estimate was two months. I built it in three days, and it was live in seven.",
    picture: { href: "/case-studies/defence-hq", src: "/assets/images/defence-hq-tile.webp", alt: "Read the Defence HQ story", credit: "© MapTiler © OpenStreetMap contributors" },
    points: [
      "I built the AI pipelines behind a daily newsletter for about 2\u00a0million people. A full day of work for three people became 20\u00a0minutes of review.",
      "I built the TOI Simulation Room, an AI game engine. Work that took months now takes days.",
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
