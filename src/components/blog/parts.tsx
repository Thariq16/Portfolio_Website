import type { CSSProperties, ReactNode } from 'react';
import Link from 'next/link';
import styles from './ArticleShell.module.css';

export function Lede({ children }: { children: ReactNode }) {
    return <p className={styles.lede}>{children}</p>;
}

export function PullQuote({ children }: { children: ReactNode }) {
    return <p className={styles.pullquote}>{children}</p>;
}

export function ExtLink({ href, children }: { href: string; children: ReactNode }) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={styles.inlineLink}>
            {children}
        </a>
    );
}

export function InternalLink({ href, children }: { href: string; children: ReactNode }) {
    return (
        <Link href={href} className={styles.inlineLink}>
            {children}
        </Link>
    );
}

export function Sources({ children }: { children: ReactNode }) {
    return <div className={styles.sources}>{children}</div>;
}

export function Figure({ caption, children }: { caption: ReactNode; children: ReactNode }) {
    return (
        <figure className={styles.figure}>
            <div className={styles.figureFrame}>{children}</div>
            <figcaption className={styles.figureCaption}>{caption}</figcaption>
        </figure>
    );
}

interface Stat {
    value: string;
    label: string;
}

export function StatRow({ stats, source }: { stats: Stat[]; source?: string }) {
    return (
        <div className={styles.statRow}>
            <div className={styles.statGrid} style={{ '--cols': stats.length } as CSSProperties}>
                {stats.map((s) => (
                    <div key={s.label}>
                        <div className={styles.statValue}>{s.value}</div>
                        <div className={styles.statLabel}>{s.label}</div>
                    </div>
                ))}
            </div>
            {source && <p className={styles.statSource}>{source}</p>}
        </div>
    );
}
