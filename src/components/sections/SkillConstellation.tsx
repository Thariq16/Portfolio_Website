import React from 'react';
import Link from 'next/link';
import styles from './SkillConstellation.module.css';

interface Result {
    practice: string;
    figure: string;
    unit: string;
    line: string;
    href: string;
}

const GROUPS: { title: string; results: Result[] }[] = [
    {
        title: 'Growing revenue',
        results: [
            { practice: 'Revenue strategy', figure: 'SAR 7.5M', unit: 'pipeline built', line: 'Opened the European enterprise market for two AI products at Fortude.', href: '/projects/saas-growth-platform' },
            { practice: 'AI products', figure: 'SAR 750K', unit: 'new revenue', line: 'Reframed AI value around specific Infor M3 ERP problems.', href: '/projects/charlie-ai-product-strategy' },
            { practice: 'Go-to-market', figure: '1,800%', unit: 'return on ad spend', line: 'Two LinkedIn campaigns aimed at decision-makers.', href: '/projects/saas-growth-platform' },
        ],
    },
    {
        title: 'Building products',
        results: [
            { practice: 'Zero to one', figure: '2', unit: 'companies founded', line: 'FieldR, a cricket analytics platform, and Chonk, a cookie brand.', href: '/projects/foundership-product' },
            { practice: 'Data and retention', figure: '+17%', unit: 'retention', line: 'Rider data decided where new battery swap stations went.', href: '/projects/retention-engine' },
            { practice: 'Product design', figure: 'UI/UX', unit: 'in Figma', line: 'From journey maps to screens developers can build.', href: '/design' },
        ],
    },
    {
        title: 'Leading people',
        results: [
            { practice: 'Team leadership', figure: '1 → 34', unit: 'people', line: 'Joined Sling Mobility as the first employee and grew the team.', href: '/career' },
            { practice: 'Community', figure: '150+', unit: 'projects', line: 'Led projects through Rotaract.', href: '/about#rotaract' },
            { practice: 'Football analytics', figure: 'Glacis United', unit: 'first-team analysis', line: 'A match report and an opposition report every week.', href: '/football' },
        ],
    },
];

export default function SkillConstellation() {
    return (
        <section className={styles.section} dir="ltr">
            <div className="container">
                <h2 className={styles.title}>What I do, and what came of it</h2>
                <p className={styles.hint}>Pick any result to read the work behind it.</p>
                <div className={styles.groups}>
                    {GROUPS.map((group) => (
                        <div key={group.title}>
                            <h3 className={styles.groupTitle}>{group.title}</h3>
                            <ul className={styles.list}>
                                {group.results.map((r) => (
                                    <li key={r.practice}>
                                        <Link href={r.href} className={styles.item}>
                                            <span className={styles.result}>
                                                <span className={styles.figure}>{r.figure}</span> <span className={styles.unit}>{r.unit}</span>
                                            </span>
                                            <span className={styles.practice}>{r.practice}</span>
                                            <span className={styles.line}>{r.line}</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
