import { BLOG_POSTS } from '../posts';
import ArticleShell from '@/components/blog/ArticleShell';
import { articleMetadata } from '@/components/blog/articleMetadata';
import { Figure, Sources, StatRow } from '@/components/blog/parts';
import FigStaleness from '@/components/blog/figures/FigStaleness';

const SLUG = 'jeeny-live-tracking-confidence-gap';
const OG_IMAGE = '/images/og/blog-jeeny-live-tracking-gap.png';
const post = BLOG_POSTS.find((p) => p.slug === SLUG)!;

export const metadata = articleMetadata(
    post,
    OG_IMAGE,
    "Jeeny and the live-tracking confidence gap: a live map that shows position but not how recent it is",
);

const FAQS = [
    {
        q: 'What is the live-tracking confidence gap?',
        a: "Jeeny's live map shows a driver's position but not how recent or reliable that position is. A stale pin and an accurate pin look the same to a rider, so a stalled driver looks like a normal wait until the wait is already sunk.",
    },
    {
        q: 'What fixes would you test?',
        a: 'A staleness indicator on the driver pin itself (an honest "last updated Xs ago"), and a visible cancellation-likelihood signal before a match is confirmed, so a rider facing a long-distance, low-probability match can choose to wait for a better one.',
    },
    {
        q: 'Did you test Jeeny yourself?',
        a: "No. This is desk research from Jeeny's Google Play and App Store listings, Arab News coverage of its Vision 2030 positioning, and recurring patterns in its Google Play reviews. I describe patterns across reviews, not individual ones.",
    },
    {
        q: 'How reliable are Play Store reviews as evidence?',
        a: "Review sections skew toward people who had a bad experience, and from the outside I can't tell how common any of these complaints are.",
    },
];

export default function JeenyArticle() {
    return (
        <ArticleShell
            post={post}
            place="Saudi Arabia"
            ogImage={OG_IMAGE}
            tldr="Reading Jeeny's Play Store reviews, I see a pattern on both sides of the app: riders cancel after waiting on a pin that hasn't moved, and drivers get matched to far-away, low-value fares. I think the shared gap is that the live map shows position but not confidence in that position. This is desk research, not a field test."
            glanceTitle="The Jeeny review at a glance"
            glance={[
                { label: 'Product', value: 'Jeeny, a Saudi ride-hailing app' },
                { label: 'Method', value: 'Desk research, not a field test' },
                { label: 'Rider pattern', value: 'Driver appears to arrive but the icon has not moved for minutes, then a cancellation after a 10+ minute wait' },
                { label: 'Driver pattern', value: 'Red demand zones with no matching requests, and fares 8–17 km away for SAR 5–10' },
                { label: 'Fixes to test', value: 'A staleness label and a cancellation-likelihood signal' },
                { label: 'Caveat', value: 'Review sections skew toward bad experiences' },
            ]}
            faqs={FAQS}
        >
            <StatRow
                stats={[
                    { value: '10+ min', label: 'Rider wait before a cancellation' },
                    { value: '8–17 km', label: 'Distance of matches drivers report' },
                    { value: 'SAR 5–10', label: 'Fares on those matches' },
                ]}
                source="Patterns across Google Play reviews, paraphrased. Not quotes."
            />

            <p>
                Jeeny&apos;s core loop is simple. You request a ride, watch a car icon move toward
                you on a map, and get in when it arrives. That map is arguably the most important
                screen in the app. It is the only thing between &quot;I trust this ride is
                coming&quot; and &quot;I&apos;m standing on the curb wondering if I&apos;ve been
                forgotten.&quot;
            </p>

            <h2>How I looked at it</h2>
            <p>
                I haven&apos;t tested Jeeny in the field the way I tested HudHud Maps. This is desk
                research: Jeeny&apos;s own Google Play and App Store listings, Arab News coverage of
                how Jeeny positions itself against Vision 2030 goals, and the complaints that repeat
                in its Google Play reviews. I&apos;m describing patterns across reviews, not quoting
                any single one. Review sections also skew toward people who had a bad experience,
                and from the outside I can&apos;t tell how common any of this is.
            </p>

            <h2>What riders report</h2>
            <p>
                A recurring theme is a driver who appears to be &quot;arriving&quot; on the map
                while the icon hasn&apos;t moved for several minutes. It ends in a cancellation,
                after the rider has already waited 10 minutes or more.
            </p>

            <h2>What drivers report</h2>
            <p>
                On the driver side the pattern is different. The demand map lights up red zones
                that don&apos;t correspond to actual incoming ride requests, and drivers get matched
                to fares 8–17 km away for SAR 5–10. A match like that makes a cancellation likely,
                either because the driver drops it or because the rider gives up first.
            </p>

            <h2>The gap I think sits underneath both</h2>
            <p>
                The live-tracking feature shows position, but it doesn&apos;t show confidence in
                that position. To a rider, a stale pin and an accurate pin look identical. Nothing
                tells you &quot;this hasn&apos;t updated in 90 seconds&quot; as opposed to
                &quot;this is live right now.&quot; Silence reads as normal until it very obviously
                isn&apos;t, and by then the wait is already sunk.
            </p>

            <h2>What I&apos;d want to test if I were the PM</h2>
            <p>Two changes.</p>
            <p>
                First, a staleness indicator on the driver pin itself. Not a redesign, just an
                honest &quot;last updated Xs ago&quot; so the rider isn&apos;t guessing.
            </p>

            <Figure caption="Illustrative mock-up, not a Jeeny screenshot. The seconds shown are examples.">
                <FigStaleness />
            </Figure>

            <p>
                Second, on the matching side, a visible cancellation-likelihood signal before a
                match is confirmed rather than after. A rider facing a long-distance,
                low-probability match could then choose to wait for a better one, instead of
                finding out ten minutes in.
            </p>
            <p>
                Neither change looks like a large engineering project to me, though I can&apos;t
                see Jeeny&apos;s stack, so that is a guess. What they share is the question behind
                them. From the outside, it looks like the metric being optimized is match speed.
                Match confidence is a different thing, and I suspect riders feel the difference
                even when they couldn&apos;t name it.
            </p>

            <h2>Sources</h2>
            <Sources>
                <ul>
                    <li>Jeeny on Google Play and the App Store</li>
                    <li>
                        &quot;Saudi ride-hailing app Jeeny goes the distance to meet Vision 2030
                        goals&quot; (Arab News)
                    </li>
                </ul>
            </Sources>
        </ArticleShell>
    );
}
