import { BLOG_POSTS } from '../posts';
import ArticleShell from '@/components/blog/ArticleShell';
import { articleMetadata } from '@/components/blog/articleMetadata';
import { Figure, StatRow } from '@/components/blog/parts';
import FigFieldrPath from '@/components/blog/figures/FigFieldrPath';

const SLUG = 'fieldr-founder-story-sri-lanka-australia';
const OG_IMAGE = '/images/og/blog-fieldr-founder-story.png';
const post = BLOG_POSTS.find((p) => p.slug === SLUG)!;

export const metadata = articleMetadata(
    post,
    OG_IMAGE,
    "From a university research project to Sri Lanka's first cricket analytics platform, running in two countries",
);

const FAQS = [
    {
        q: 'What was FieldR?',
        a: "Sri Lanka's first cricket data analytics platform. It started in 2019 as a university research project and ran in two countries.",
    },
    {
        q: 'How was demand validated?',
        a: 'Coaches from clubs registered under Sri Lanka Cricket reviewed the project and gave letters of intent committing to use the application before any production code was written.',
    },
    {
        q: 'How did FieldR reach Australia?',
        a: 'Traction, pre-seed funding and selection into the Spiralation Seed Funding program run by ICTA Sri Lanka made it possible to take FieldR to two clubs serving the Sri Lankan diaspora community in Australia.',
    },
    {
        q: "What would you do differently?",
        a: 'Chase simplicity before analytical depth. The coaches who used the tool every week wanted three numbers they could trust and act on before a match, not thirty to interpret.',
    },
];

export default function FieldrArticle() {
    return (
        <ArticleShell
            post={post}
            place="Sri Lanka and Australia"
            ogImage={OG_IMAGE}
            tldr="FieldR began in 2019 as a university research project and became Sri Lanka's first cricket data analytics platform, running in two countries. Coaches' letters of intent came before any production code. What I'd change is that we chased analytical depth before we had nailed simplicity."
            glanceTitle="FieldR at a glance"
            glance={[
                { label: 'Product', value: "FieldR, Sri Lanka's first cricket data analytics platform" },
                { label: 'Started', value: '2019, as a university research project' },
                { label: 'Founders', value: 'Thariq Hamad, Nasif Nuha and Azhar Anees' },
                { label: 'Reach', value: 'Sri Lanka, and two clubs in Australia' },
                { label: 'Tracked', value: '30+ data points per game' },
                { label: 'Conversion', value: '75% of active free users to paid' },
                { label: 'Funding', value: 'Pre-seed, and the Spiralation Seed Funding program (ICTA Sri Lanka)' },
            ]}
            faqs={FAQS}
        >
            <StatRow
                stats={[
                    { value: '2', label: 'Countries' },
                    { value: '30+', label: 'Data points tracked per game' },
                    { value: '75%', label: 'Active free users converted to paid' },
                ]}
            />

            <p>
                In 2019, FieldR was a university research project. By the time we wound it down, it
                was Sri Lanka&apos;s first cricket data analytics platform, running in two
                countries.
            </p>

            <h2>Demand before technology</h2>
            <p>
                It didn&apos;t begin as a startup. It began with access to something most student
                teams don&apos;t have: direct relationships with coaches from clubs registered under
                Sri Lanka Cricket. Several of them reviewed the project and gave us letters of
                intent, committing to use the application, before we had written a line of
                production code.
            </p>
            <p>
                That is the only reason I think the research project survived contact with a real
                market. We validated demand with the people who would actually pay before we
                validated the technology.
            </p>

            <h2>Building it out</h2>
            <p>
                From there, with Nasif Nuha and Azhar Anees, we built it properly. The platform
                tracked more than 30 data points per game, and academies and club-level coaches used
                it. We started at the grassroots, with schools and clubs, because that part of
                cricket was far less served than the national level. The coaches there became the
                people who recommended it to other coaches.
            </p>
            <p>
                We also launched a digital scoresheet as a second, standalone product, so everyday
                club players had a reason to use FieldR without caring about advanced analytics.
            </p>

            <Figure caption="FieldR's path from research project to a second country.">
                <FigFieldrPath />
            </Figure>

            <p>
                That traction was enough to win pre-seed funding and a place in the Spiralation Seed
                Funding program run by ICTA Sri Lanka. It was also enough to take FieldR to
                Australia: two clubs, serving the Sri Lankan diaspora community there.
            </p>
            <p>
                We converted 75% of active free users to paid. For a product built by a small team
                on a small budget, that is a number I&apos;m still proud of.
            </p>

            <h2>What I&apos;d do differently</h2>
            <p>
                We spent too long chasing analytical depth before we had nailed simplicity. The
                coaches who used the tool every week wanted three numbers they could trust and act
                on before a match, not thirty they had to interpret. We learned that from user
                pushback, not from planning for it up front.
            </p>
            <p>
                Six years, one research project, two countries. It&apos;s still the clearest
                example I have of what founder-level ownership looks like day to day.
            </p>
        </ArticleShell>
    );
}
