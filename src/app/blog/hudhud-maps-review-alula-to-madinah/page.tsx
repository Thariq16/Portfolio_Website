import { BLOG_POSTS } from '../posts';
import ArticleShell from '@/components/blog/ArticleShell';
import { articleMetadata } from '@/components/blog/articleMetadata';
import { Figure, StatRow } from '@/components/blog/parts';
import FigCameras from '@/components/blog/figures/FigCameras';

const SLUG = 'hudhud-maps-review-alula-to-madinah';
const OG_IMAGE = '/images/og/blog-hudhud-maps-review.png';
const post = BLOG_POSTS.find((p) => p.slug === SLUG)!;

export const metadata = articleMetadata(
    post,
    OG_IMAGE,
    'Testing HudHud Maps on a 336 km drive from AlUla to Madinah',
);

const FAQS = [
    {
        q: "What is different about HudHud's camera alerts?",
        a: "The live alerts for upcoming traffic cameras are split by type. Overhead cameras check for seatbelt and mobile phone violations, and roadside cameras check speed. That tells you what the camera is looking for, not only that one is ahead.",
    },
    {
        q: "What is the open question about HudHud's speed limit corrections?",
        a: "HudHud lets users correct the posted speed limit on a road segment. I don't know how it catches corrections that are wrong or submitted in bad faith, and a crowdsourced feature like this only holds up if it does.",
    },
    {
        q: 'What four gaps would you prioritize on HudHud Maps?',
        a: 'Warn about network dead zones before the signal drops, add animal crossing alerts since the road signs already exist, flag roads without street lighting the way speed cameras are flagged, and improve the English transliteration of Arabic place names outside the main cities.',
    },
    {
        q: 'Is this a full review of HudHud Maps?',
        a: 'No. It is a field note from one drive on one route, from AlUla to Madinah in summer 2026.',
    },
];

export default function HudHudArticle() {
    return (
        <ArticleShell
            post={post}
            place="AlUla to Madinah, Saudi Arabia"
            ogImage={OG_IMAGE}
            tldr="I drove 336 km from AlUla to Madinah using HudHud Maps instead of Google Maps. Its camera alerts split by type stood out, its speed limit correction feature raises an open question about abuse, and there are four gaps I'd prioritize next. It's one drive on one route, so read it as a field note."
            glanceTitle="The HudHud test at a glance"
            glance={[
                { label: 'Route', value: 'AlUla to Madinah, 336 km' },
                { label: 'App tested', value: 'HudHud Maps, used instead of Google Maps' },
                { label: 'When', value: 'Summer 2026' },
                { label: 'Method', value: 'One drive on one route' },
                { label: 'Standout', value: 'Live camera alerts split by type' },
                { label: 'Open question', value: 'How wrong or bad-faith speed limit corrections are caught' },
            ]}
            faqs={FAQS}
        >
            <StatRow
                stats={[
                    { value: '336 km', label: 'Route driven' },
                    { value: '2', label: 'Camera alert types' },
                    { value: '4', label: "Gaps I'd prioritize" },
                ]}
                source="One drive, one route, summer 2026"
            />

            <p>
                In summer 2026 I drove from AlUla to Madinah, 336 km, and used HudHud Maps for the
                whole route instead of Google Maps. That is one drive on one route, so read this as
                a field note and not a full review.
            </p>

            <h2>The camera alerts</h2>
            <p>
                The first thing I noticed was the live alert for upcoming traffic cameras, and that
                the alerts are split by type. Overhead cameras are for seatbelt and mobile phone
                violations. Roadside cameras are for speed. For anyone driving into Saudi Arabia
                for the first time, that alone is worth the download, because it tells you what the
                camera is checking and not only that one is ahead.
            </p>

            <Figure caption="Schematic of the two camera types HudHud alerts for. Not a screenshot.">
                <FigCameras />
            </Figure>

            <p>
                It&apos;s the sort of hyperlocal detail where a Saudi-built map has a real advantage
                over a global competitor.
            </p>

            <h2>Correcting the speed limit</h2>
            <p>
                HudHud lets you correct the posted speed limit on any road segment when the
                app&apos;s default doesn&apos;t match the road. I like the instinct. A local team
                can pull in corrections faster than a global one is likely to.
            </p>
            <p>
                The open question is what happens when a correction is wrong, or submitted in bad
                faith. I don&apos;t know yet how HudHud catches that, and a feature like this only
                holds up if they do.
            </p>
            <p>
                I submitted a correction myself. The confirmation read &quot;Submitted, thanks for
                helping others.&quot; That&apos;s a small detail, but I&apos;d have liked to find out
                later whether my correction was accepted, rejected, or still waiting. Closing that
                loop would make contributors feel their input matters.
            </p>

            <h2>What impressed me</h2>
            <p>
                As a Product Manager, what impressed me most is that HudHud already clears the bar
                for everyday use, and that it&apos;s clearly iterating from real driving conditions
                instead of waiting for perfection. I can&apos;t see its roadmap, so that is an
                inference from the details above. The camera types and the correction feature both
                look like decisions made by people who have spent time on these roads.
            </p>

            <h2>Four gaps I&apos;d prioritize if I were the PM</h2>
            <ol>
                <li>Flag network dead zones before the signal drops, not after.</li>
                <li>Animal crossing alerts. The road signs for them already exist.</li>
                <li>Flag roads without street lighting, the way speed cameras are already flagged.</li>
                <li>
                    Cleaner English transliteration of Arabic place names outside the main cities. I
                    read that one as data still catching up, not a design problem.
                </li>
            </ol>
            <p>
                If even a couple of these are already on the roadmap, I&apos;m genuinely excited to
                see where this goes.
            </p>
            <p>What&apos;s one hyperlocal detail you wish global map apps got right in your country?</p>
        </ArticleShell>
    );
}
