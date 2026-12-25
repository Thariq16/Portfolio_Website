import { BLOG_POSTS } from '../posts';
import ArticleShell from '@/components/blog/ArticleShell';
import { articleMetadata } from '@/components/blog/articleMetadata';
import { Figure, InternalLink, StatRow } from '@/components/blog/parts';
import FigOwnership from '@/components/blog/figures/FigOwnership';

const SLUG = 'battery-swap-to-energy-as-a-service';
const OG_IMAGE = '/images/og/blog-battery-swap-to-energy-as-a-service.png';
const post = BLOG_POSTS.find((p) => p.slug === SLUG)!;

export const metadata = articleMetadata(
    post,
    OG_IMAGE,
    'From battery swapping to Energy-as-a-Service: battery tokens funded 100 batteries through community capital',
);

const FAQS = [
    {
        q: 'What does Energy-as-a-Service mean here?',
        a: 'Moving the business from selling battery swaps to selling energy as an ongoing service, with partial ownership of the batteries opened to community investment.',
    },
    {
        q: 'How many batteries did the token programme fund?',
        a: '100 new-generation batteries, funded through community capital.',
    },
    {
        q: 'What did you try before battery tokens?',
        a: 'Cabinets in roadside garages on a revenue-share basis, which grew the network without paying for every site.',
    },
    {
        q: 'What changes for the business when the community co-owns the batteries?',
        a: 'It becomes a harder business to run. The batteries stop being infrastructure you own and become an asset the community owns alongside you, so the job moves from running the swap network to managing the energy asset, with accountability to people who now have a stake in it.',
    },
];

export default function EnergyAsAServiceArticle() {
    return (
        <ArticleShell
            post={post}
            place="Sling Mobility, Sri Lanka"
            ogImage={OG_IMAGE}
            tldr="At Sling Mobility the battery was the biggest asset in the business and sat idle between swaps. We opened partial ownership of the batteries to community investors through battery tokens, moving from selling swaps toward selling energy as a service. The programme funded 100 batteries."
            glanceTitle="The decision at a glance"
            glance={[
                { label: 'Company', value: 'Sling Mobility, Sri Lanka' },
                { label: 'Shift', value: 'From battery swapping to Energy-as-a-Service' },
                { label: 'Mechanism', value: 'Battery tokens opening partial ownership to the community' },
                { label: 'Funded', value: '100 batteries through community capital' },
                { label: 'Earlier step', value: 'Revenue-share cabinets in roadside garages' },
                { label: 'Open question', value: 'Who owns the asset once the network exists?' },
            ]}
            faqs={FAQS}
        >
            <StatRow
                stats={[{ value: '100', label: 'Batteries funded through community capital' }]}
                source="From the Sling Mobility case study"
            />

            <p>
                The most interesting product decision I made at Sling Mobility was deciding what the
                battery itself was allowed to become. It had nothing to do with a feature.
            </p>
            <p>
                We started as a straightforward battery-swap service. A rider needs power, we hand
                them a charged battery, and we repeat. The battery was the single biggest physical
                asset in the whole business, and between swaps it mostly sat idle in a cabinet.
            </p>
            <p>
                So the second phase we planned was a different one. We would tokenize partial
                ownership of the batteries themselves, open that asset to community investment, and
                move the business from selling swaps to selling energy as an ongoing service.
            </p>
            <p>
                I had already seen a smaller version of the idea work. We&apos;d put cabinets in
                roadside garages on a revenue-share basis, which grew the network without us paying
                for every site. The battery tokens went a step further. The public could fund
                new-generation batteries and receive a share of the revenue. That programme funded
                100 batteries through community capital.
            </p>

            <Figure caption="The product decision, simplified. It is not a legal or financial structure.">
                <FigOwnership />
            </Figure>

            <h2>What changes when you do that</h2>
            <p>
                It becomes a different business, and a harder one to run. The batteries stop being
                infrastructure you own and become an asset the community owns alongside you. Your
                job changes from running the swap network to managing the energy asset. Managing it
                comes with accountability to people who now have a stake in it. Someone who has put
                money into a battery can reasonably ask how that battery is doing, and the business
                has to be set up to answer.
            </p>

            <h2>The question I&apos;d keep asking</h2>
            <p>
                Most EV infrastructure conversations stop at charging versus swapping. The question
                I&apos;d keep asking on any team building this is who owns the asset once the
                network exists, and whether the business is designed to answer that.
            </p>
            <p>
                I wrote separately about{' '}
                <InternalLink href="/blog/ksa-ev-charging-where-demand-sits">
                    where EV charging demand sits in Saudi Arabia
                </InternalLink>
                . In both pieces, the product work that interests me sits in the layer around the hardware.
            </p>
        </ArticleShell>
    );
}
