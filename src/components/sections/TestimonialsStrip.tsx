'use client';

import React, { useEffect, useRef, useState } from 'react';
import styles from './TestimonialsStrip.module.css';

export type Testimonial = {
    quote: string;
    name: string;
    title: string;
    company: string;
    relationship: string;
};

const testimonials: Testimonial[] = [
    {
        quote: "Thariq consistently demonstrated a rare balance of strategic thinking, technical understanding, and strong people leadership. He has a clear ability to translate complex business requirements into actionable product roadmaps while working closely with engineering, hardware, and operations teams. I would confidently recommend him for senior product leadership roles, especially in environments that require close coordination between software, hardware, and operational teams.",
        name: "Hikam Badurdeen",
        title: "DevOps Engineer",
        company: "Sling Mobility",
        relationship: "Direct Report · January 2026",
    },
    {
        quote: "Thariq's ability to handle multiple projects was unlike any I've seen before and made a dramatic increase in the productivity level of our company. No matter how tense a meeting, Thariq made sure everyone left with a smile. As a team member or a leader, Thariq earns my highest recommendation.",
        name: "Janith Tharaka Samaratunga",
        title: "Coach Development Lead",
        company: "MillenniumIT ESP",
        relationship: "Direct Manager · October 2019",
    },
    {
        quote: "Working with Thariq was refreshing and easy because he was crystal clear in his communication and expectations. He would go into the smallest detail to make sure everything was looked at. I would recommend Thariq to any brand that needs a Product Lead that goes above and beyond no matter what was tasked.",
        name: "Dhanushka De Silva",
        title: "Marketing Consultant",
        company: "Sling Mobility",
        relationship: "Client · June 2024",
    },
    {
        quote: "We started working as cross-functional teams and ended up building synergies and delivering as one team. Over the year long experience working with Thariq, I admired his patience, his perseverance, his team spirit and commitment for his work, and I'm glad to recommend him to those who like to get work done.",
        name: "Geetha Gopal",
        title: "PMI Future 50 Awardee · Digital Transformation Leader",
        company: "Client Collaboration",
        relationship: "Client · July 2024",
    },
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
// Pinned sideways scroll only where there is room for it and motion is welcome; otherwise a swipe rail.
const PIN_QUERY = '(min-width: 900px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)';

export default function TestimonialsStrip() {
    const sectionRef = useRef<HTMLElement>(null);
    const viewportRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const [pinned, setPinned] = useState(false);
    const [active, setActive] = useState(0);
    const last = testimonials.length - 1;

    useEffect(() => {
        const mq = window.matchMedia(PIN_QUERY);
        const sync = () => setPinned(mq.matches);
        sync();
        mq.addEventListener('change', sync);
        return () => mq.removeEventListener('change', sync);
    }, []);

    useEffect(() => {
        const section = sectionRef.current;
        const viewport = viewportRef.current;
        const track = trackRef.current;
        if (!section || !viewport || !track) return;
        const cards = Array.from(track.children) as HTMLElement[];
        const centre = (card: HTMLElement) => card.offsetLeft + card.offsetWidth / 2;
        let raf = 0;

        const update = () => {
            raf = 0;
            if (!pinned) {
                const mid = viewport.scrollLeft + viewport.clientWidth / 2;
                const distances = cards.map((c) => Math.abs(centre(c) - mid));
                setActive(distances.indexOf(Math.min(...distances)));
                return;
            }
            const rect = section.getBoundingClientRect();
            const position = clamp(-rect.top / (rect.height - window.innerHeight)) * last;
            const i = Math.min(Math.floor(position), last - 1);
            const x = centre(cards[i]) + (centre(cards[i + 1]) - centre(cards[i])) * (position - i);
            track.style.transform = `translateX(${viewport.clientWidth / 2 - x}px)`;
            // How much of each quote is inked. The first one fills as the section arrives.
            const arrival = clamp((window.innerHeight * 0.8 - rect.top) / (window.innerHeight * 0.8));
            cards.forEach((c, n) => {
                c.style.setProperty('--ink', String(n === 0 ? arrival : clamp((position - n + 0.85) / 0.75)));
            });
            setActive(Math.round(position));
        };
        const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
        const target: HTMLElement | Window = pinned ? window : viewport;

        update();
        target.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            cancelAnimationFrame(raf);
            target.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            track.style.transform = '';
            cards.forEach((c) => c.style.removeProperty('--ink'));
        };
    }, [pinned, last]);

    const goTo = (n: number) => {
        const section = sectionRef.current;
        const viewport = viewportRef.current;
        const card = trackRef.current?.children[n] as HTMLElement | undefined;
        if (!section || !viewport || !card) return;
        if (pinned) {
            const top = section.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({ top: top + (n / last) * (section.offsetHeight - window.innerHeight), behavior: 'smooth' });
        } else {
            viewport.scrollTo({ left: card.offsetLeft + card.offsetWidth / 2 - viewport.clientWidth / 2, behavior: 'smooth' });
        }
    };

    if (testimonials.length === 0) return null;

    return (
        <section
            ref={sectionRef}
            className={`${styles.section} ${pinned ? styles.pinned : ''}`}
            style={{ '--count': testimonials.length } as React.CSSProperties}
            dir="ltr"
        >
            <div className={styles.stage}>
                <h2 className={styles.title}>What colleagues say</h2>
                <div ref={viewportRef} className={styles.viewport}>
                    <div ref={trackRef} className={styles.track}>
                        {testimonials.map((t, i) => {
                            const words = t.quote.split(' ');
                            return (
                                <figure key={t.name} className={`${styles.card} ${i === active ? styles.current : ''}`}>
                                    <blockquote className={styles.quote} style={{ '--words': words.length } as React.CSSProperties}>
                                        {words.map((word, w) => (
                                            <React.Fragment key={w}>
                                                <span className={styles.word} style={{ '--w': w } as React.CSSProperties}>
                                                    {w === 0 ? '“' : ''}{word}{w === words.length - 1 ? '”' : ''}
                                                </span>{' '}
                                            </React.Fragment>
                                        ))}
                                    </blockquote>
                                    <figcaption className={styles.author}>
                                        <span className={styles.name}>{t.name}</span>
                                        <span className={styles.role}>{t.title} · {t.company}</span>
                                        <span className={styles.relationship}>{t.relationship}</span>
                                    </figcaption>
                                </figure>
                            );
                        })}
                    </div>
                </div>
                <div className={styles.rail}>
                    {testimonials.map((t, i) => (
                        <button
                            key={t.name}
                            type="button"
                            className={`${styles.step} ${i <= active ? styles.stepDone : ''}`}
                            aria-current={i === active}
                            onClick={() => goTo(i)}
                        >
                            {t.name.split(' ')[0]}
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}
