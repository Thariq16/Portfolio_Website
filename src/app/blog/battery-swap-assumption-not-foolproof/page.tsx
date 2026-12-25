import { BLOG_POSTS } from '../posts';
import ArticleShell from '@/components/blog/ArticleShell';
import { articleMetadata } from '@/components/blog/articleMetadata';
import { Figure, StatRow } from '@/components/blog/parts';
import FigInference from '@/components/blog/figures/FigInference';

const SLUG = 'battery-swap-assumption-not-foolproof';
const OG_IMAGE = '/images/og/blog-battery-swap-assumption.png';
const post = BLOG_POSTS.find((p) => p.slug === SLUG)!;

export const metadata = articleMetadata(
    post,
    OG_IMAGE,
    "The battery-swap assumption I knew wasn't foolproof: riders were losing about 90 seconds per swap while we waited for a perfect reading",
);

const FAQS = [
    {
        q: 'What was the assumption?',
        a: "That when the charger's current draw dropped, the battery was fully charged. If current was still flowing, the system inferred the battery wasn't done. Once it dropped, it assumed a full charge and opened the pigeonhole.",
    },
    {
        q: "Why ship something you knew wasn't foolproof?",
        a: 'It was still better than what came before and cut swap time meaningfully. Waiting for a direct, certain reading would have meant shipping nothing while riders kept losing about 90 seconds on every swap.',
    },
    {
        q: 'How was it fixed?',
        a: "In the next version, once we had built an IoT layer that let the battery and the backend communicate directly, so nothing had to be inferred.",
    },
];

export default function NotFoolproofArticle() {
    return (
        <ArticleShell
            post={post}
            place="Sling Mobility, Sri Lanka"
            ogImage={OG_IMAGE}
            tldr="An early version of our battery-swap system inferred that a battery was full from the charger's current draw. I knew that wasn't foolproof and shipped it anyway, because it still beat what came before. An IoT layer later let the battery and backend talk directly."
            glanceTitle="The decision at a glance"
            glance={[
                { label: 'Company', value: 'Sling Mobility, Sri Lanka' },
                { label: 'System', value: 'Battery-swap cabinet, early version' },
                { label: 'Assumption', value: 'When current draw drops, the battery is full' },
                { label: 'Known risk', value: 'Not foolproof' },
                { label: 'Fix', value: 'An IoT layer for direct battery-to-backend communication' },
                { label: 'Cost of waiting', value: 'About 90 seconds lost per swap' },
            ]}
            faqs={FAQS}
        >
            <StatRow
                stats={[{ value: '~90 s', label: 'Riders kept losing this per swap while we waited' }]}
            />

            <p>
                One version of a product I built made an assumption I knew wasn&apos;t fully safe.
                We shipped it anyway, because it was still better than what came before.
            </p>
            <p>
                At Sling Mobility, an early version of our battery-swap system had to know when a
                battery was fully charged before releasing it to a rider. At that stage we
                didn&apos;t have a direct, certain reading. What we had was the charger&apos;s
                current draw. If current was still flowing, we inferred the battery wasn&apos;t
                done. Once it dropped, we assumed a full charge and opened the pigeonhole.
            </p>

            <Figure caption="How the early version decided a battery was full, and what replaced it.">
                <FigInference />
            </Figure>

            <p>
                It worked, and it cut swap time meaningfully. It also wasn&apos;t foolproof, and I
                knew that when we shipped it. If the current dropped for any reason other than a
                full battery, the system would open a pigeonhole on a battery that wasn&apos;t
                full.
            </p>
            <p>
                We fixed it properly in the next version, once we had built the IoT layer that let
                the battery and the backend talk to each other directly. After that, nothing had to
                be inferred.
            </p>
            <p>
                I could name the assumption exactly, and I fixed it as soon as I could do better. I
                also don&apos;t think the earlier version was a mistake. Waiting for a direct,
                certain reading would have meant shipping nothing, and riders would have kept losing
                about 90 seconds on every swap in the meantime.
            </p>
        </ArticleShell>
    );
}
