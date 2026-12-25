import { BLOG_POSTS } from '../posts';
import ArticleShell from '@/components/blog/ArticleShell';
import { articleMetadata } from '@/components/blog/articleMetadata';
import { ExtLink, Figure, InternalLink, Sources, StatRow } from '@/components/blog/parts';
import FigDemandZones from '@/components/blog/figures/FigDemandZones';

const SLUG = 'ksa-ev-charging-where-demand-sits';
const OG_IMAGE = '/images/og/blog-ksa-ev-charging-demand.png';
const post = BLOG_POSTS.find((p) => p.slug === SLUG)!;

export const metadata = articleMetadata(
    post,
    OG_IMAGE,
    "Where Saudi Arabia's EV charging demand actually sits: EVIQ targets 5,000 chargers across 1,000 hubs by 2030",
);

const FAQS = [
    {
        q: 'Does battery swapping suit Saudi Arabia?',
        a: 'Swapping and battery-as-a-service make the most sense where home charging is unreliable: frequent power cuts, no dedicated parking, no fixed address to install a charger. As far as I can tell that is not the typical Saudi household story, because grid reliability is high and charging is increasingly built into new developments.',
    },
    {
        q: 'Where does EV charging demand sit in Saudi Arabia?',
        a: "I think it sits in large planned compounds, on university campuses and in dense urban districts, not in scattered household retrofits. The compound case is already happening. The campus and dense-district cases are hypotheses I haven't tested with operators.",
    },
    {
        q: 'What is EVIQ planning?',
        a: "Its near-term buildout is concentrated on cities and the highway corridors connecting them (Riyadh, Jeddah, Dammam), not a blanket household push, with a 2030 target of 5,000 chargers across 1,000 hubs.",
    },
    {
        q: 'Which product problem is under-served?',
        a: "Who owns and services the infrastructure inside a compound or a campus, not just who installs the charger. If this were my roadmap, that operational layer is where I'd build, at the cost of a smaller headline market.",
    },
];

export default function KsaEvChargingArticle() {
    return (
        <ArticleShell
            post={post}
            place="Saudi Arabia"
            ogImage={OG_IMAGE}
            tldr="Most Saudi EV infrastructure talk defaults to more public chargers. I think the demand sits in planned compounds, university campuses and dense districts, and the under-built product layer is who owns and services the chargers once they are installed."
            glanceTitle="EV charging demand at a glance"
            glance={[
                { label: 'Topic', value: 'EV charging demand in Saudi Arabia' },
                { label: 'Where it sits', value: 'Compounds, campuses and dense districts' },
                { label: 'Evidence', value: 'An ABB compound project in Riyadh and the EVIQ rollout plan' },
                { label: 'Key figure', value: "EVIQ's 2030 target: 5,000 chargers across 1,000 hubs" },
                { label: 'Untested', value: 'The campus and dense-district cases' },
                { label: 'My lens', value: 'Battery-swap product work at Sling Mobility' },
            ]}
            faqs={FAQS}
        >
            <StatRow
                stats={[
                    { value: '3', label: 'Places I think demand sits' },
                    { value: '5,000', label: 'Chargers in the EVIQ 2030 target' },
                    { value: '1,000', label: 'Hubs in that plan' },
                ]}
                source="EVIQ's stated 2030 target. Sources below."
            />

            <p>
                Most conversations about EV infrastructure in Saudi Arabia default to &quot;more
                public chargers, more adoption.&quot; I think that framing skips over where the
                demand sits. I spent several years on the battery side of this problem at Sling
                Mobility in Sri Lanka, and that is the lens I&apos;m reading it through.
            </p>

            <h2>Where swapping makes sense, and where it doesn&apos;t</h2>
            <p>
                Battery swapping and battery-as-a-service make the most sense in markets where home
                charging is unreliable: frequent power cuts, no dedicated parking, no fixed address
                to install a charger at. That isn&apos;t the typical Saudi household story. As far
                as I can tell, grid reliability here is high, and charging is increasingly built
                into new residential developments as a fixed amenity instead of being retrofitted
                later.
            </p>
            <p>
                ABB recently supplied EV chargers directly into a residential compound project in
                Riyadh, with different charger specs for apartment units and for villas. I think
                that is the pattern forming: infrastructure investment flowing into large, planned
                residential communities, not scattered individual household retrofits.
            </p>
            <p>
                EVIQ&apos;s rollout reflects some of the same logic. Its near-term buildout is
                concentrated on cities and the highway corridors connecting them (Riyadh, Jeddah,
                Dammam), not a blanket household push, with a 2030 target of 5,000 chargers across
                1,000 hubs.
            </p>

            <h2>Where I think the gap is</h2>
            <p>Three places stand out to me.</p>
            <ul>
                <li>
                    <strong>Large compound developments.</strong> This one is already happening, as
                    the ABB example shows.
                </li>
                <li>
                    <strong>University campuses.</strong> Confined, high-density populations with
                    short daily travel distances.
                </li>
                <li>
                    <strong>Dense urban districts.</strong> In my read, road capacity in some of
                    these districts hasn&apos;t kept pace with how many people live there. In those
                    places a two-wheeler EV fleet for last-mile delivery seems to matter more than
                    another public charger for personal cars.
                </li>
            </ul>
            <p>
                The campus and dense-district cases are hypotheses. I haven&apos;t tested them with
                any operators.
            </p>

            <Figure caption="Compounds are already happening. Campuses and dense districts are my hypotheses.">
                <FigDemandZones />
            </Figure>

            <h2>The part I don&apos;t see treated as a product problem</h2>
            <p>
                Who owns and services the infrastructure inside a compound or a campus? Not just
                who installs the charger. Someone has to keep it working, deal with faults, and
                answer to the residents or students who rely on it.
            </p>
            <p>
                Public charging still matters for tourism and event-driven demand. But if this were
                my roadmap, that operational layer is where I&apos;d build. It&apos;s a narrower,
                more specific bet than &quot;EVs are growing, so charging companies win,&quot; and
                the cost of it is a smaller headline market. One compound operator is one customer,
                not a city.
            </p>
            <p>
                The other side of this argument, who owns the battery asset once a network exists,
                is in{' '}
                <InternalLink href="/blog/battery-swap-to-energy-as-a-service">
                    From Battery Swapping to Energy-as-a-Service
                </InternalLink>
                .
            </p>

            <h2>Sources</h2>
            <Sources>
                <ul>
                    <li>
                        <ExtLink href="https://www.arabnews.com/node/2621290/business-economy">
                            EVIQ to complete 60 EV charging stations by end of 2025, focus shifts to
                            highways (Arab News)
                        </ExtLink>
                    </li>
                    <li>
                        <ExtLink href="https://new.abb.com/news/detail/67379/abb-supplies-ev-chargers-for-residential-compound-in-saudi-arabia">
                            ABB supplies EV chargers for residential compound in Saudi Arabia (ABB
                            news center)
                        </ExtLink>
                    </li>
                </ul>
            </Sources>
        </ArticleShell>
    );
}
