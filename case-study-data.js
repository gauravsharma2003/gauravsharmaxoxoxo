const caseStudies = [
  {
    slug: "defence-hq",
    category: "AI product · Built end to end",
    title: "Defence HQ, a Live Map of World Conflicts",
    metaTitle: "Defence HQ AI Product Case Study | Gaurav Sharma",
    metaDescription:
      "How Gaurav Sharma built Defence HQ for The Times of India: an AI platform that finds conflicts around the world and shows them on a live map.",
    summary:
      "For people who love geopolitics: the world's conflicts, as dots on one map.",
    role: "Associate Product Consultant, Times Internet",
    link: { href: "https://timesofindia.indiatimes.com/defence/war-room", label: "See Defence HQ live" },
    image: {
      src: "/assets/images/defence-hq.webp",
      height: 1029,
      alt: "A globe with markers for live events, and switches for conflicts, events, routes, military and pipelines",
      note: "The live map. © MapTiler © OpenStreetMap contributors",
    },
    outcome:
      "I built it myself, with AI-assisted development. It went live on The Times of India in February 2026.",
    challenge:
      "The news tells you what happened today. If you love geopolitics, you also want to know where a conflict began, who is involved, and how it got here. That can take a lot of open tabs.",
    approach: [
      "Made each conflict a dot on the map. Pick one, and you can trace it back to its origin: who is involved, and how, when and where it happened.",
      "Designed AI agents that detect conflicts in real time, sort them by type, and sum up each event.",
      "Showed how sure we are. Each live event counts its sources, on a scale from unverified to confirmed.",
      "Added layers for live events, trade routes, military activity and gas pipelines, so readers can see what else is going on around a conflict.",
      "Owned the whole path: the first idea, the strategy, the UX, and the version that went live.",
    ],
  },
  {
    slug: "toi-app-games-funnel-optimization",
    category: "Engagement · Funnel design",
    metric: "18% → 65%",
    funnel: { from: 18, to: 65, label: "Games funnel conversion in the TOI App over eight months" },
    metricLabel: "Games funnel conversion",
    title: "TOI App Games Funnel Optimisation",
    metaTitle: "TOI App Games Funnel Optimisation Case Study | Gaurav Sharma",
    metaDescription:
      "How Gaurav Sharma used data analysis and UX improvements to improve the Times of India App games funnel from 18% to 65%.",
    summary:
      "People found the games in the Times of India App. Most of them never started one.",
    role: "Associate Product Consultant, Times Internet",
    outcome:
      "The games funnel went from 18% to 65% in eight months.",
    challenge:
      "There was a clear leak between finding the games and starting one. My job was to learn where people dropped off, and to give them a more direct way in.",
    approach: [
      "Followed the funnel step by step to find the biggest leaks.",
      "Redesigned the entry points in the app, so the games were easier to find and to enter.",
      "Added new games, made the navigation simpler, and kept improving the path from the first tap to the first move.",
    ],
    learnings:
      "I stopped asking for “more engagement” and started asking where people drop off. That question gave us things to fix.",
  },
  {
    slug: "consumer-app-retention",
    category: "Retention · Consumer apps",
    metric: "+13%",
    metricLabel: "Overall app retention",
    title: "Consumer App Retention Through Interactive Content",
    metaTitle: "Consumer App Retention Case Study | Gaurav Sharma",
    metaDescription:
      "A product management case study on improving consumer app retention through games, funnel optimisation, UX improvements, and analytics.",
    summary:
      "Using games and interactive content to give people a good reason to come back.",
    role: "Product Management Intern, Times Internet",
    outcome:
      "This work contributed to a 13% rise in overall app retention, and 65% of the people who played came back the next day.",
    challenge:
      "Games could easily have stayed a nice extra. We wanted something we could rely on to bring people back, which meant measuring retention and engagement the whole way through.",
    approach: [
      "Owned the games vertical on the TOI App, and kept improving launches, the funnel and the experience.",
      "Set up tracking with Google Analytics 4 and Microsoft Clarity, so drop-offs had nowhere to hide.",
      "Combined competitor analysis and user research with constant experiments.",
    ],
    learnings:
      "Set up the tracking before the experiments. Without it, we would have been guessing why people leave.",
  },
  {
    slug: "toi-app-homepage-redesign",
    category: "Discovery · Product design",
    title: "TOI App Homepage Redesign",
    metaTitle: "TOI App Homepage Redesign Case Study | Gaurav Sharma",
    metaDescription:
      "How Gaurav Sharma helped shape the Times of India App homepage redesign, improving hierarchy, personalisation, and content discovery.",
    summary:
      "Helping readers find their story faster on a very busy front page.",
    role: "Associate Product Consultant, then Associate Product Manager, Times Internet",
    outcome:
      "I helped shape the TOI App homepage redesign, with a clearer hierarchy, more personalisation and easier discovery.",
    challenge:
      "The homepage of a big news app has to work for a lot of people at once: readers in a hurry, editors with priorities, and a design that still has to make sense.",
    approach: [
      "Worked through the redesign with editorial, engineering, design and business.",
      "Pushed for a stronger hierarchy and more useful ways to discover stories.",
      "Turned our personalisation goals into requirements the team could deliver.",
    ],
    learnings:
      "Editors, designers and engineers each have a different idea of a good homepage. It helps to agree on what the reader needs first, and to write it down.",
  },
  {
    slug: "news-personalization-product-operations",
    category: "Personalisation · ML operations",
    title: "News Personalisation Product Operations",
    metaTitle: "News Personalisation Product Case Study | Gaurav Sharma",
    metaDescription:
      "A product operations case study on operationalising news personalisation with behavioural signals across ML, engineering, design, and editorial teams.",
    summary:
      "Turning what readers do into stories they are more likely to care about.",
    role: "Associate Product Consultant, then Associate Product Manager, Times Internet",
    outcome:
      "I helped turn news personalisation into a working routine across ML, engineering, design and editorial.",
    challenge:
      "Personalisation only helps when reader behaviour, editors' judgement and product delivery work together, day after day.",
    approach: [
      "Worked closely with ML, engineering, design and editorial.",
      "Translated editorial and business goals into clear product requirements.",
      "Used reader behaviour as the starting point for what people should discover next.",
    ],
    learnings:
      "Most of the work was not the model. It was getting every team to agree on what goes in, who decides, and who owns the result.",
  },
  {
    slug: "et-markets-toi-app-integration",
    category: "Integration · Audience growth",
    title: "ET Markets Integration in the TOI App",
    metaTitle: "ET Markets Integration in TOI App Case Study | Gaurav Sharma",
    metaDescription:
      "A product integration case study on bringing ET Markets into the Times of India App to serve a high-intent market audience.",
    summary:
      "Giving readers who follow the markets a home inside the Times of India App.",
    role: "Associate Product Consultant, Times Internet",
    outcome:
      "ET Markets became part of the TOI App, with editorial, engineering and business working from one plan.",
    challenge:
      "Adding a specialist product to a large news app takes more than a new tab. The people behind the content, the product and the business all need the same plan.",
    approach: [
      "Brought editorial, engineering and business together around the integration.",
      "Kept the focus on who it was for: readers with a strong interest in the markets.",
      "Turned shared goals into product requirements and a delivery plan.",
    ],
    learnings:
      "Knowing exactly who it was for helped the most. Readers who follow the markets gave three teams one shared goal.",
  },
];

export default caseStudies;
