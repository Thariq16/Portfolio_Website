import { BLOG_POSTS } from '../posts';
import ArticleShell from '@/components/blog/ArticleShell';
import { articleMetadata } from '@/components/blog/articleMetadata';
import { Figure, StatRow } from '@/components/blog/parts';
import FigVersions from '@/components/blog/figures/FigVersions';

const SLUG = 'glacis-united-first-season-performance-analyst';
const OG_IMAGE = '/images/og/blog-glacis-united-first-season.png';
const post = BLOG_POSTS.find((p) => p.slug === SLUG)!;

export const metadata = articleMetadata(
    post,
    OG_IMAGE,
    'My first season as a performance analyst at Glacis United FC: 4,437 match events captured by hand',
);

const FAQS = [
    {
        q: 'Why was the match data captured manually?',
        a: 'Capturing the data was entirely manual, but detailed. The club was going through challenging times and could not be asked to invest in computer vision, and Gibraltar only has two grounds with similar setups, so usable tactical camera footage is hard to get from either one.',
    },
    {
        q: 'What was the first version of the platform?',
        a: 'An Excel workbook. It became a Lovable web app for data visualisation (V0.1), added data entry (V0.2), and then moved onto my own Supabase project (V0.3).',
    },
    {
        q: "What changed once you understood the coaches' game model?",
        a: "The data started to make far more sense. Knowing the coach's game model and each player's functional responsibilities on match day made the platform I built significantly better and more meaningful.",
    },
    {
        q: 'What is next for the platform?',
        a: 'Automating what can be automated. Most of the build so far happened late at night, around matchday deadlines.',
    },
];

export default function GlacisArticle() {
    return (
        <ArticleShell
            post={post}
            place="Gibraltar"
            ogImage={OG_IMAGE}
            tldr="I joined Glacis United FC midway through the 25/26 season as part-time First Team Performance Analyst and worked through 10 matches, 4,437 match events and 10 opposition analyses. The club could not afford a proper video setup, so I captured the data by hand and built the platform myself, from an Excel workbook to my own Supabase project."
            glanceTitle="The season at a glance"
            glance={[
                { label: 'Club', value: 'Glacis United FC, Gibraltar' },
                { label: 'Role', value: 'Part-time First Team Performance Analyst' },
                { label: 'Season', value: '25/26, joined midway' },
                { label: 'Output', value: '10 matches, 4,437 match events, 10 opposition analyses' },
                { label: 'Data capture', value: 'Manual' },
                { label: 'Platform', value: 'Excel workbook, then Lovable, then my own Supabase project' },
            ]}
            faqs={FAQS}
        >
            <StatRow
                stats={[
                    { value: '10', label: 'Matches' },
                    { value: '4,437', label: 'Match events captured' },
                    { value: '10', label: 'Opposition analyses' },
                ]}
                source="Glacis United FC, 25/26 season (from midway)"
            />

            <p>
                I joined Glacis United FC midway through the 25/26 season as their part-time First
                Team Performance Analyst. After 10 matches, 4,437 match events, 10 opposition team
                analyses and countless player feedback sessions, the season is over.
            </p>

            <h2>Making the data mean something</h2>
            <p>
                My job was to put a data-gathering process in place and turn what it produced into
                something meaningful for coaches and players. Many of the players were seeing
                visualisations of their own match performance for the first time in their playing
                careers.
            </p>
            <p>
                To do that well I had to rely on my own football knowledge and spend time with the
                coaches, learning their game model and the functional responsibilities of each
                player. As analysts we see data and plan our reports and recommendations around it.
                But the moment you truly understand the coach&apos;s game model and what each player
                is responsible for on match day, the data starts to make far more sense. That
                realisation made the platform I built significantly better and more meaningful.
            </p>

            <h2>Why the data capture was manual</h2>
            <p>
                Capturing the data was a tedious process, entirely manual, but detailed. I know that
                in today&apos;s AI-driven world I could have explored computer vision. But when a
                club is going through challenging times, it&apos;s difficult to ask them to invest.
                On top of that, Gibraltar only has two grounds, and both have similar setups, so
                getting usable tactical camera footage is genuinely difficult from either one.
            </p>
            <p>
                In an environment where a club can&apos;t afford a proper setup, I needed a
                different approach to solving problems. My background in tech and product
                management pushed me to build a platform instead.
            </p>

            <h2>How the platform grew</h2>
            <p>
                It started as an Excel workbook. V0.1 was a Lovable web app for data visualisation.
                V0.2 used Lovable for data entry as well as visualisation. V0.3 moved off Lovable
                and runs directly on my own Supabase project. Next is automating what can be
                automated.
            </p>

            <Figure caption="The platform's build history, from the first workbook to today.">
                <FigVersions />
            </Figure>

            <p>
                It now covers pass maps, possession-loss hotspots, set-piece retention, attacking
                phase sequencing and individual player profiles. Each week that fed a post-match
                performance report on Glacis United and a pre-match opposition report for the head
                coach.
            </p>
            <p>
                Building this while keeping the analysis work on track meant most of it happened
                late at night, around matchday deadlines.
            </p>
            <p>First season done. A lot learned. Nowhere near finished.</p>
        </ArticleShell>
    );
}
