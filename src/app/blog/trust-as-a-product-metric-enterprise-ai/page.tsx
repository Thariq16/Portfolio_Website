import { BLOG_POSTS } from '../posts';
import ArticleShell from '@/components/blog/ArticleShell';
import { articleMetadata } from '@/components/blog/articleMetadata';
import { Figure, PullQuote, StatRow } from '@/components/blog/parts';
import FigTrustCard from '@/components/blog/figures/FigTrustCard';
import FigCompounding from '@/components/blog/figures/FigCompounding';

const SLUG = 'trust-as-a-product-metric-enterprise-ai';
const OG_IMAGE = '/images/og/blog-trust-as-a-product-metric.png';
const post = BLOG_POSTS.find((p) => p.slug === SLUG)!;

export const metadata = articleMetadata(
    post,
    OG_IMAGE,
    "I Don't Have a Trust Metric Yet: early-adopter usage grew 75% once answers showed a trust score",
);

const FAQS = [
    {
        q: 'What is a trust score for an AI answer?',
        a: 'In the assistant I worked on, a validation layer graded the sources behind each answer for relevance before it reached the user. It was scored against the RAGAS framework (faithfulness, accuracy, relevancy and other checks) and shown as a trust score on the answer, next to a thumbs up and thumbs down.',
    },
    {
        q: "Why isn't model accuracy enough?",
        a: "Accuracy describes the model. In my experience what blocked adoption was whether users could see where an answer came from and whether they believed it was safe to act on without re-checking. Some testers also thought the tool was there to replace them, which is a rollout problem and not an accuracy problem.",
    },
    {
        q: 'How do you measure trust without a clean metric?',
        a: 'I watch whether users check an answer before acting on it, whether usage repeats without someone pulling them back in to verify, and whether asking "why did it say that" gets a real answer or a shrug. It is less tidy than an accuracy score, but in my experience it is closer to what predicts adoption.',
    },
    {
        q: 'Why do buyers ask "why not just use ChatGPT"?',
        a: "A general-purpose model and a tool built on your own documents look nearly identical on day one. The difference appears over weeks, as the tool gets sharper on your product, clients and processes. That compounding value can't be shown in a single trial session, so I would show the same query answered on day one and day thirty, side by side.",
    },
];

export default function TrustMetricArticle() {
    return (
        <ArticleShell
            post={post}
            place="Enterprise AI"
            ogImage={OG_IMAGE}
            tldr="Three situations from my enterprise AI work had little to do with model accuracy: an assistant nobody used until it showed its sources and a trust score, a tool that became a governance problem once it could answer HR questions, and buyers asking why they should pay when ChatGPT exists. I don't have a clean trust metric, but I know the three behaviors I watch instead."
            glanceTitle="The trust problem at a glance"
            glance={[
                { label: 'Topic', value: 'Trust in enterprise AI products' },
                { label: 'Evidence', value: 'Three situations from my enterprise AI work (employer and products unnamed)' },
                { label: 'Framework', value: 'RAGAS: faithfulness, accuracy, relevancy and other checks' },
                { label: 'Result', value: 'Early-adopter usage grew 75% after the trust layer' },
                { label: 'Governance fix', value: 'PII-handling rules and department-based access control' },
                { label: 'Still unsolved', value: 'Proving value to buyers who ask why not ChatGPT' },
            ]}
            faqs={FAQS}
        >
            <StatRow
                stats={[
                    { value: '+75%', label: 'Early-adopter usage after the trust layer' },
                    { value: '90 days', label: 'Free trial that buyers still questioned' },
                ]}
            />

            <p>
                Three situations from my enterprise AI work taught me the same thing, and none of
                them was about model accuracy. I&apos;m leaving the company and the products unnamed.
            </p>

            <h2>The assistant nobody used</h2>
            <p>
                We launched an enterprise AI answer assistant internally first, before taking it to
                any client. Adoption was bad. Not &quot;needs a few tweaks&quot; bad. People just
                weren&apos;t using it.
            </p>
            <p>
                I sat down with one colleague to understand why, expecting a technical complaint. I
                got two, and neither was about the model.
            </p>
            <p>
                The first was that the tool gave answers but never showed where they came from.
                Nobody could tell a current, correct answer from a stale or wrong one, and without
                that, nobody trusted it enough to act on it. The second was separate. The people
                testing it did day-to-day work that looked a lot like what the tool was now doing,
                and they weren&apos;t shy about saying they thought it was there to replace them.
            </p>
            <p>
                Neither of those is an accuracy problem. Both are rollout problems: how we
                introduced the tool mattered as much as what the tool did.
            </p>
            <p>
                So we built a validation layer that grades the sources behind every answer for
                relevance before the answer reaches the user. It was scored against a real
                framework, RAGAS, which checks things like faithfulness, accuracy and relevancy
                among others, and we surfaced the result as a trust score on each answer. Next to
                it went a simple thumbs up and thumbs down, with a prompt asking what went wrong on
                a thumbs down.
            </p>

            <Figure caption="Illustrative layout, not a screenshot of the product. The answer shows its sources, a trust score, and a way to say what went wrong.">
                <FigTrustCard />
            </Figure>

            <p>
                Once people could see why an answer deserved trust, and not only that it sounded
                confident, usage started moving. Usage among early adopters grew 75%. Not long
                after, we pitched the same tool to a new client, and they liked it enough to want
                to run with it.
            </p>
            <PullQuote>
                The model never got smarter through any of this. What changed was what the user
                could see. Trust is a product feature, not an engineering metric.
            </PullQuote>

            <h2>The tool that got too good at HR questions</h2>
            <p>
                A tool I helped ship was built to answer product questions. In testing we found it
                was just as good at pulling insights from structured internal data: an
                employee&apos;s project history, KPIs and career progression, taken straight from
                HR-style records.
            </p>
            <p>
                It worked, and it worked well, with specific, correct answers and none of the vague
                AI filler. That was exactly the moment it stopped being a feature win and became a
                governance problem. The instant a tool can answer &quot;what has this person been
                working on and how are they performing&quot; on demand, you have created a new kind
                of access that didn&apos;t exist before, whether you meant to or not.
            </p>
            <p>
                So before it went anywhere near a real rollout, we built two things that had
                nothing to do with the AI itself. One was a set of rules for handling personal
                data. The other was department-based access control, so that only someone&apos;s
                actual manager could see their own team&apos;s data, and not anyone who happened to
                have access to the tool. That isn&apos;t a problem you solve once. Every new use
                case for the same tool reopens it.
            </p>

            <h2>The prospects who asked about ChatGPT</h2>
            <p>
                We gave enterprise prospects 90 days to trial an AI tool built on their own data,
                for free. A lot of them still asked why they should pay for it when they could just
                use ChatGPT.
            </p>
            <p>
                That question stalled more deals than any feature gap did. On day one it
                wasn&apos;t even a wrong question. A general-purpose model and a tool trained on
                your own documents look nearly identical the first time you use them. The
                difference shows up over weeks, as the tool gets sharper on your specific product,
                your specific clients and your internal process. That value compounds, and you
                can&apos;t prove it in a single trial session.
            </p>
            <p>
                We never fully solved this while I was there. What I&apos;d try now is to stop
                selling day-one capability altogether, and show the same query answered on day one
                and on day thirty, side by side. The buyer would see the curve directly instead of
                being asked to believe it exists.
            </p>

            <Figure caption="Concept sketch of the argument, not measured data.">
                <FigCompounding />
            </Figure>

            <h2>What I watch instead</h2>
            <p>
                None of these three were solved by making the model more accurate. Each came down
                to whether the user could see a reason to trust the output enough to act on it. In
                the ChatGPT case, it came down to a reason I never fully found.
            </p>
            <p>
                That has made me suspicious of any review of an AI product that only reports
                accuracy, precision and recall. Those numbers describe the model. They don&apos;t
                tell you whether anyone trusts it enough to use it without checking behind it
                first.
            </p>
            <p>
                I don&apos;t have a clean metric for trust. What I watch instead is whether users
                check an answer before acting on it, whether usage repeats without someone pulling
                them back in to verify, and whether asking &quot;why did it say that&quot; gets a
                real answer or a shrug. None of that is as tidy as an accuracy score. In my
                experience, it&apos;s closer to what predicts adoption.
            </p>
        </ArticleShell>
    );
}
