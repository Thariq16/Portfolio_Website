export interface BlogPost {
    slug: string;
    title: string;
    excerpt: string;
    date: string; // ISO, for lastModified / sorting
    displayDate: string;
    readTime: string;
    category: string;
}

export const BLOG_POSTS: BlogPost[] = [
    {
        slug: 'sabbaq-2026-madinah-sports-hackathon',
        title: 'SABBAQ 2026: What a Madinah Sports Hackathon Says About Saudi Sports Tech',
        excerpt: "Notes from a 72-hour sports innovation hackathon in Madinah – and why the real opportunity may not be another isolated product, but the layer that connects the data.",
        date: '2026-08-25',
        displayDate: 'August 25, 2026',
        readTime: '6 min read',
        category: 'Sports Tech',
    },
    {
        slug: 'arsenal-2026-27-ucl-ambitions',
        title: 'Arsenal 2026/27: Why the Left Side Decides Our Champions League Campaign',
        excerpt: "A tactical read on Arsenal's transfer window and attacking rhythm this season – and why the real Champions League case rests on the left channel finally exploding, not on outside solutions.",
        date: '2026-08-15',
        displayDate: 'August 15, 2026',
        readTime: '3 min read',
        category: 'Tactical Analysis',
    },
    {
        slug: 'hudhud-maps-review-alula-to-madinah',
        title: 'Testing HudHud Maps on a 336 km Drive from AlUla to Madinah',
        excerpt: "I used HudHud Maps instead of Google Maps for a 336 km drive from AlUla to Madinah. What worked, the one question I couldn't answer, and four things I'd prioritize next.",
        date: '2026-07-15',
        displayDate: 'July 15, 2026',
        readTime: '2 min read',
        category: 'Product Review',
    },
    {
        slug: 'glacis-united-first-season-performance-analyst',
        title: 'My First Season as a Performance Analyst at Glacis United FC, and the Platform I Built',
        excerpt: "10 matches, 4,437 match events and 10 opposition analyses. The club couldn't afford a proper video setup, so I built the platform myself.",
        date: '2026-06-15',
        displayDate: 'June 15, 2026',
        readTime: '2 min read',
        category: 'Football Analysis',
    },
    {
        slug: 'jeeny-live-tracking-confidence-gap',
        title: 'Jeeny and the Live-Tracking Confidence Gap',
        excerpt: "Jeeny's live map shows where the car is, but nothing about how recent that position is. From its Play Store reviews, I think that gap sits underneath a pattern of cancellations on both sides of the app.",
        date: '2026-05-15',
        displayDate: 'May 15, 2026',
        readTime: '3 min read',
        category: 'Product Review',
    },
    {
        slug: 'trust-as-a-product-metric-enterprise-ai',
        title: "I Don't Have a Trust Metric Yet. Here's What I Watch Instead",
        excerpt: "Three situations from my enterprise AI work had almost nothing to do with model accuracy. They came down to whether users could see a reason to trust the output. I don't have a clean metric for that, but I know what I watch.",
        date: '2026-04-15',
        displayDate: 'April 15, 2026',
        readTime: '4 min read',
        category: 'AI Products',
    },
    {
        slug: 'ksa-ev-charging-where-demand-sits',
        title: "Where Saudi Arabia's EV Charging Demand Actually Sits",
        excerpt: "Most EV infrastructure talk in Saudi Arabia defaults to more public chargers. After building battery-swap products, I think the demand is concentrated in compounds, campuses and dense districts, and the open product problem is who services the chargers once they're installed.",
        date: '2026-03-15',
        displayDate: 'March 15, 2026',
        readTime: '3 min read',
        category: 'Market Notes',
    },
    {
        slug: 'battery-swap-to-energy-as-a-service',
        title: 'From Battery Swapping to Energy-as-a-Service',
        excerpt: 'The most interesting product decision I made at Sling Mobility was deciding what the battery itself was allowed to become.',
        date: '2026-02-15',
        displayDate: 'February 15, 2026',
        readTime: '2 min read',
        category: 'Product Management',
    },
    {
        slug: 'battery-swap-assumption-not-foolproof',
        title: "The Battery-Swap Assumption I Knew Wasn't Foolproof",
        excerpt: "An early version of our battery-swap system inferred that a battery was full from the charger's current draw. I knew it wasn't foolproof, and I shipped it anyway.",
        date: '2026-01-15',
        displayDate: 'January 15, 2026',
        readTime: '2 min read',
        category: 'Product Management',
    },
    {
        slug: 'fieldr-founder-story-sri-lanka-australia',
        title: 'From a University Research Project to Cricket Analytics in Two Countries',
        excerpt: "FieldR started in 2019 as a university research project and became Sri Lanka's first cricket data analytics platform, running in two countries. What made it survive, and what I'd do differently.",
        date: '2025-12-15',
        displayDate: 'December 15, 2025',
        readTime: '2 min read',
        category: 'Founder Notes',
    },
    {
        slug: 'product-lead-failed-product-six-weeks',
        title: 'Six Years of Work, Gone in Six Weeks',
        excerpt: "I was Product Lead on a product that ran for six years. After a breakdown of trust, usage fell to zero in about six weeks. I'm not naming it, but I can say what it taught me.",
        date: '2025-11-15',
        displayDate: 'November 15, 2025',
        readTime: '1 min read',
        category: 'Product Management',
    },
];
