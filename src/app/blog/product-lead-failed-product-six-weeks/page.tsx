import { BLOG_POSTS } from '../posts';
import ArticleShell from '@/components/blog/ArticleShell';
import { articleMetadata } from '@/components/blog/articleMetadata';
import { Figure } from '@/components/blog/parts';
import FigSixWeeks from '@/components/blog/figures/FigSixWeeks';

const SLUG = 'product-lead-failed-product-six-weeks';
const OG_IMAGE = '/images/og/blog-six-years-six-weeks.png';
const post = BLOG_POSTS.find((p) => p.slug === SLUG)!;

export const metadata = articleMetadata(
    post,
    OG_IMAGE,
    'Six years of work, gone in six weeks: a product led for six years whose usage fell to zero after a breakdown of trust',
);

const FAQS = [
    {
        q: 'What was the product?',
        a: "I'm not naming it. The specifics aren't the point.",
    },
    {
        q: 'What happened to it?',
        a: 'A breakdown of trust set off a social backlash, and user activity went from normal to zero in about six weeks. The product is on hibernation now, the user data has been deleted and the platform can no longer be accessed.',
    },
    {
        q: 'What was your role?',
        a: 'Product Lead, and one of the co-founders, for the six years it ran.',
    },
    {
        q: 'What did it teach you?',
        a: "More about product management than any course I've come across. Success teaches you a few things, and failure teaches you many that you can avoid at the next stage.",
    },
];

export default function SixWeeksArticle() {
    return (
        <ArticleShell
            post={post}
            place="Personal experience"
            ogImage={OG_IMAGE}
            tldr="I was Product Lead, and a co-founder, on a product that ran for six years. After a breakdown of trust, usage went from normal to zero in about six weeks. I'm not naming it, but I can say what it taught me."
            glanceTitle="The story at a glance"
            glance={[
                { label: 'Role', value: 'Product Lead and co-founder' },
                { label: 'Ran for', value: 'Six years' },
                { label: 'Collapse', value: 'Normal usage to zero in about six weeks' },
                { label: 'Status now', value: 'Hibernation, user data deleted, platform inaccessible' },
                { label: 'Product name', value: 'Withheld' },
            ]}
            faqs={FAQS}
        >
            <p>
                I was Product Lead on a product that ran for six years, and I was one of its
                co-founders. A breakdown of trust set off a social backlash, and user activity went
                from normal to zero in about six weeks.
            </p>
            <p>I&apos;m not naming it. The specifics aren&apos;t the point.</p>
            <p>
                There is no tidy ending to report. The product is on hibernation now. The user data
                has been deleted and the platform can no longer be accessed. Six years of work, gone
                in six weeks.
            </p>

            <Figure caption="Drawn to scale: six years is roughly 52 times six weeks.">
                <FigSixWeeks />
            </Figure>

            <p>
                For a long time I thought the reason to tell a story like this was to show that you
                recovered from it. I don&apos;t think that anymore. The reason to tell it is that it
                happened, and that I can say what it actually taught me.
            </p>
            <p>
                It taught me more about product management than any course I&apos;ve come across.
                Success teaches you a few things. Failure teaches you many, and they&apos;re the
                ones you can avoid at the next stage. I didn&apos;t understand how literally true
                that was until I lived it. I now count being Product Lead on a failed product as a
                blessing in my career.
            </p>
            <p>What&apos;s the version of this you haven&apos;t told yet?</p>
        </ArticleShell>
    );
}
