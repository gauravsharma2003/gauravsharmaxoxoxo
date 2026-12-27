import assetUrl from "./asset-url";

// "months" sets the width of a step on the home page. A role without it is not on that path.
const experienceData = [
  {
    // Official Paytm press-kit asset: https://ir.paytm.com/press-kit
    icon: assetUrl("/assets/images/paytm-logo.png"),
    iconSize: [936, 714],
    organization: "Paytm",
    position: "Associate Product Manager",
    date: "September 2026 to now",
    months: 4,
    short: "I built an AI automation that resolves about 90% of daily travel disruptions, around 270 cases a day, with no human needed.",
    intro:
      "I own Checkin, a new Paytm Travel app that we're still building. You talk, and an AI agent takes you all the way from finding a trip to a booked ticket. You don't touch the screen once. It will cover flights, hotels, buses and trains, and you can type if you'd rather.",
    points: [
      "Own the roadmap, product requirements, UX and AI evals, from discovery to booking.",
      "Building MCPs that bring travel booking to Muse, ChatGPT, Grok and Claude, so people can book from the assistant they already use.",
      "Built an AI automation that resolves about 90% of daily travel disruptions, around 270 cases a day, with no human stepping in. That's about 350 fewer contacts a day for our support agents.",
      "Compared travel platforms side by side, then fixed mismatched bus ratings and cleared repeated flight options out of our search results.",
      "Got the Rising Star award at Paytm Travel in November 2026.",
    ],
    website: "https://paytm.com/",
  },
  {
    icon: assetUrl("/assets/images/times-internet-logo.png"),
    iconSize: [480, 138],
    organization: "Times Internet",
    position: "Associate Product Manager",
    date: "June 2026 to August 2026",
    months: 3,
    short: "I helped web video revenue grow by 50%, by using AI to match each video with the articles it belongs to.",
    intro:
      "I led product work across TOI One, ET Markets and ET News. The goals: easier discovery, more personal content, stronger first-party data, and fewer people leaving on their very first day.",
    points: [
      "Increased web video revenue by 50%. Embeddings now match videos with the right articles, so nobody has to do it by hand.",
      "Built AI products with LLMs, embeddings and RAG for content intelligence, conversational experiences and editorial automation.",
      "Wrote the PRDs, prioritised the roadmaps, defined what success looks like, and kept engineering, editorial and business moving together through launch.",
    ],
    website: "https://timesinternet.in",
  },
  {
    icon: assetUrl("/assets/images/times-internet-logo.png"),
    iconSize: [480, 138],
    organization: "Times Internet",
    position: "Associate Product Consultant",
    date: "September 2025 to June 2026",
    months: 9,
    short: "I took Defence HQ from an idea to a live product. It tracks conflicts around the world on a live map.",
    intro:
      "This is where I learned how much a clear way in matters. In eight months, the TOI App games funnel went from 18% to 65%, through better use of data, new games and simpler navigation.",
    points: [
      "Built the AI pipelines behind a daily newsletter for about 2 million people. A full day of work for three people became a 20-minute review.",
      "Took Defence HQ from the first idea to launch, and built it myself. It's an AI platform that detects conflicts around the world, summarises events, and shows them on a live map.",
      "Built the TOI Simulation Room, an AI game engine that writes game logic, rules and starter code. Work that took months now takes days.",
      "Brought ET Markets into the TOI App, for readers who care about finance.",
      "Ran user research, competitor analysis and experiments with the content, product and growth teams.",
    ],
    links: [
      ["/case-studies/defence-hq", "Read the Defence HQ story"],
      ["/case-studies/toi-app-games-funnel-optimization", "Read the games story"],
    ],
    website: "https://timesinternet.in",
  },
  {
    icon: assetUrl("/assets/images/times-internet-logo.png"),
    iconSize: [480, 138],
    organization: "Times Internet",
    position: "Product Management Intern",
    date: "July 2024 to September 2025",
    months: 14,
    short: "I ran the games section of the TOI App, and overall app retention went up 13%.",
    intro:
      "I started with the games section of the TOI App. Overall app retention went up 13%, and 65% of the people who played came back the next day.",
    points: [
      "Improved launches, funnels and UX in short loops: ship it, measure it, make it better.",
      "Set up product tracking from end to end with GA4 and Microsoft Clarity, so we could see where people dropped off.",
      "Built a pop-up manager that made ads less intrusive while revenue performance held.",
      "Studied competitors and talked to users to decide what to build next.",
    ],
    links: [["/case-studies/consumer-app-retention", "Read the retention story"]],
    website: "https://timesinternet.in",
  },
  {
    organization: "IIC, GTBIT, GGSIPU",
    position: "President",
    date: "July 2023 to August 2024",
    intro:
      "Before all that, I led the innovation council at my college. We helped students who had an idea and needed a first step.",
    points: [
      "Hosted events and workshops on innovation and technology, with help from outside partners.",
      "Supported student projects and startups with mentorship and guidance.",
      "Brought people from different disciplines together to build things.",
    ],
    website: "https://iic.mic.gov.in/",
  },
];

export default experienceData;
