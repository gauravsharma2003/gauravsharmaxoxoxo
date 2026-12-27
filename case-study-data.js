const caseStudies = [
  {
    slug: "toi-app-games-funnel-optimization",
    category: "Engagement · Funnel design",
    tile: "Most players didn’t come back. We fixed the leaks first and brought in new players last, so growth had to wait.",
    decision: ["Fix the leaks first. Bring in new players last.", "New people would have left through the same gaps, so growth had to wait."],
    metric: "18% → 65%",
    funnel: { from: 18, to: 65, label: "Share of players who finish the daily game and come back the next day" },
    metricLabel: "Players who finish the daily game and come back the next day",
    title: "TOI App Games Funnel Optimisation",
    metaTitle: "TOI App Games Funnel Optimisation Case Study | Gaurav Sharma",
    metaDescription:
      "How Gaurav Sharma used data and UX changes to bring more players back to the daily game in the Times of India App: from 18% to 65% in eight months.",
    summary:
      "People tried the games in the Times of India App. Most of them didn’t come back.",
    role: "I found where players dropped off, and made it easier to stay, as Associate Product Consultant at Times Internet",
    outcome:
      "The share of players who finish the daily game and come back the next day went from 18% to 65% in eight months.",
    challenge:
      "A daily game only works if people finish it, and then want the next one. We lost most of them on the way.",
    approach: [
      "Followed the data step by step, and found the two biggest leaks: the games listing page, and the congrats screen after a game.",
      "Changed the games listing page so that games were easier to find, down to a single pixel that caused a problem. That improved the top of the funnel: more people got into a game.",
      "Removed 10 pixels of wasted space on the congrats screen, to make room for a widget that led to the next game without breaking the loop. That raised repeat play.",
      "Added new games and simpler navigation.",
      "Brought in new players when the leaks were fixed.",
    ],
    learnings:
      "Small things decide if people come back. So fix them before you bring in more people.",
  },
  {
    slug: "defence-hq",
    category: "AI product · Built end to end",
    decision: ["Build it myself, instead of waiting two months.", "I also made it run by itself, so nobody had to update the map by hand."],
    title: "Defence HQ, a Live Map of World Conflicts",
    metaTitle: "Defence HQ AI Product Case Study | Gaurav Sharma",
    metaDescription:
      "How Gaurav Sharma built Defence HQ, a live map of world conflicts for The Times of India, in three days. The first estimate was two months.",
    summary:
      "The world’s conflicts, all on one map, for people who follow geopolitics.",
    role: "I owned it end to end, as Associate Product Consultant at Times Internet",
    link: { href: "https://timesofindia.indiatimes.com/defence/war-room", label: "See Defence HQ live" },
    picture: "/assets/images/defence-hq-tile.webp",
    image: {
      src: "/assets/images/defence-hq.webp",
      height: 1029,
      alt: "A globe with markers for live events, and switches for conflicts, events, routes, military and pipelines",
      note: "The live map.",
      credit: "© MapTiler © OpenStreetMap contributors",
    },
    metric: "Live in 7 days",
    proof: { number: "7 days", picture: "pace", caption: "Drawn to scale, next to the first estimate of two months." },
    outcome:
      "to go live on The Times of India, in February 2026. I took it from the first idea to launch, and built it myself in three days, with AI-assisted development.",
    challenge:
      "The news tells you what happened today. If you follow geopolitics, you also want to know where a conflict began, who is involved, and how it got here. That can take a lot of open tabs.",
    approach: [
      "Made each conflict a dot on the map. Pick one, and you can trace it back to its origin: who is involved, and how, when and where it happened.",
      "Designed AI agents that detect new conflicts, sort them by type, and sum up each event.",
      "Showed how sure we are. Each live event shows how many sources it has, on a scale from unverified to confirmed.",
      "Added layers for live events, trade routes, military activity and gas pipelines, so readers can see what else is going on around a conflict.",
      "Kept it cheap to run, with scheduled jobs and a low-cost grounding layer.",
    ],
    learnings:
      "Build it for the people who care the most. Geopolitics fans stayed: they spent 2.5 times as long with Defence HQ as readers spend with a normal article.",
  },
  {
    slug: "how-people-book-flights",
    category: "User research · Travel",
    title: "Price or Trust? How\u00a0People Book Flights",
    metaTitle: "Price or Trust? How People Book Flights | Gaurav Sharma",
    metaDescription:
      "What Gaurav Sharma heard in user interviews at Paytm about booking flights: price comes first, but trust decides, most of all for trips abroad.",
    summary:
      "I asked three people who travel a lot how they choose where to book a flight.",
    role: "I ran the interviews, as Associate Product Manager at Paytm",
    fares: true,
    outcome:
      "The travellers I met want the lowest price, but only from a site they trust.",
    headings: ["The question", "What I heard"],
    challenge:
      "Many people open Paytm every day to pay. Would they also book a flight there? In September 2026, I talked to three people who travel several times a year, and asked how they plan and book.",
    approach: [
      "Price drives the search. They open an app they know, then check the price in several others.",
      "Trust decides. A site they don’t know can be much cheaper and still lose. One person would pay up to ₹5,000 more to book with an app they know.",
      "Trips abroad raise the bar. They look harder at baggage, meals and timing, and take fewer risks.",
      "One good trip changes a lot. An offer brought a longtime Paytm user to a first flight booking. It went well, and now they look there first.",
    ],
    learnings: [
      ["In news, trust comes first. With flights, price starts the search, and trust ends it.", "The travellers I met open an app they know, and still compare prices. I think it calms them before they pay."],
      ["Trust belongs to a task, not to a brand.", "People trust Paytm with their money every day. A flight has to earn that trust again."],
      ["A booking page must never look shady.", "One person was very clear about that. So a clean, honest screen is worth the work."],
    ],
    meaning: {
      title: "What it means for Paytm Travel",
      text: "Get the first booking right, before anything else. Price brings people in, and a good first trip brings them back, so that booking has to be easy and feel safe. The aim: people still compare, but they start with us. And trust is tested again after the booking, for example when a flight is disrupted. There, the automation that I built takes care of the ticket, and updates the traveller by email and WhatsApp.",
    },
  },
  {
    slug: "whos-that-ipl-game",
    category: "Games · A failure",
    title: "Who’s That, an IPL Game That Failed",
    metaTitle: "Who’s That, an IPL Game That Failed | Gaurav Sharma",
    metaDescription:
      "Gaurav Sharma on a Times of India cricket game that failed in the IPL season: what the team rushed, what the numbers and players said, and what they learned.",
    summary:
      "We wanted to be part of the IPL hype, so we rushed out a game. People didn’t enjoy it.",
    role: "Associate Product Consultant, Times Internet",
    jersey: true,
    outcome:
      "It failed badly. Try one, and you’ll see why.",
    headings: ["The idea", "What went wrong"],
    challenge:
      "It was the 2026 IPL season, and we wanted a game that matched the mood. You saw the colour and the number of a cricketer’s jersey, and you had three guesses to type the name.",
    approach: [
      "We rushed it to catch the hype, and never asked the simple question: will our players like this?",
      "We assumed too much. Almost nobody remembers that many names from a colour and a number.",
      "The numbers showed a lot of friction. A player told us why: a game should take stress away, and playing this one again felt like more of it.",
      "It was hard on us too. Making a new one for every day took a lot of work.",
    ],
    learnings:
      "Test the idea before you build it. A colour, a number and a few players were all we needed. And a daily game has to be easy to enjoy, and easy for the team to make again tomorrow. At Paytm, I asked travellers how they book while the app was still being built.",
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
      "I ran the games section of the Times of India App, and worked on bringing people back.",
    role: "Product Management Intern, Times Internet",
    outcome:
      "This work contributed to a 13% rise in overall app retention.",
    challenge:
      "Games could easily have stayed a nice extra. We wanted something we could rely on to bring people back, which meant measuring retention and engagement the whole way through.",
    approach: [
      "Owned the games section, and kept improving launches, the funnel and the experience.",
      "Set up tracking with Google Analytics 4 and Microsoft Clarity, so we could see where people left.",
      "Studied competitors and users, and kept running experiments.",
    ],
    learnings:
      "Set up the tracking before the experiments. Without it, we would have been guessing where people leave.",
  },
  {
    slug: "toi-app-homepage-redesign",
    category: "Discovery · Product design",
    title: "TOI App Homepage Redesign",
    metaTitle: "TOI App Homepage Redesign Case Study | Gaurav Sharma",
    metaDescription:
      "How Gaurav Sharma helped shape the Times of India App homepage redesign, improving hierarchy, personalisation, and content discovery.",
    summary:
      "Helping readers of the Times of India App find their story faster on a very busy front page.",
    role: "Associate Product Consultant, then Associate Product Manager, Times Internet",
    outcome:
      "I helped shape the TOI App homepage redesign, with a clearer order, more stories picked for each reader, and an easier way to find the rest.",
    challenge:
      "The homepage of a big news app has to work for a lot of people at once: readers in a hurry, and editors with priorities. And the page still has to make sense.",
    approach: [
      "Worked through the redesign with editorial, engineering, design and business.",
      "Pushed for one clear order on the page, so stories are easier to find.",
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
      "Showing each reader news that fits what they like to read.",
    role: "Associate Product Consultant, then Associate Product Manager, Times Internet",
    outcome:
      "As a consultant, I helped turn news personalisation into a working routine across ML, engineering, design and editorial. As Associate Product Manager, I led this work.",
    challenge:
      "Every day, we had to fit together what readers did, what editors thought, and what we could deliver.",
    approach: [
      "Worked closely with ML, engineering, design and editorial.",
      "Translated editorial and business goals into clear product requirements.",
      "Used reader behaviour as the starting point for what people should discover next.",
    ],
    learnings:
      "The model was the smaller part. Most of the work was getting every team to agree on what goes in, who decides, and who owns the result.",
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
      "A specialist product had to fit inside a large news app, and work for editorial, engineering and business.",
    approach: [
      "Brought editorial, engineering and business together around the integration.",
      "Kept the focus on who it was for: readers with a strong interest in the markets.",
      "Turned shared goals into product requirements and a delivery plan.",
    ],
    learnings:
      "Knowing exactly who it was for helped the most. It gave three teams the same reader to think about.",
  },
];

export default caseStudies;
