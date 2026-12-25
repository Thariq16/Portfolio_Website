import styles from './figures.module.css';

const STEPS = [
    { title: '2019: a university research project', detail: 'Cricket performance data, no budget, no team' },
    { title: 'Letters of intent from coaches', detail: 'Before any production code was written' },
    { title: 'Built out with two co-founders', detail: '30+ data points tracked per game' },
    { title: 'Pre-seed funding and Spiralation', detail: 'Seed Funding program, run by ICTA Sri Lanka' },
    { title: 'Australia: two clubs', detail: 'Serving the Sri Lankan diaspora community' },
];

export default function FigFieldrPath() {
    return (
        <svg
            className={styles.svg}
            viewBox="0 0 520 340"
            role="img"
            aria-label="FieldR's path: a 2019 university research project, letters of intent from coaches, built out with two co-founders, pre-seed funding and the Spiralation Seed Funding program, then two clubs in Australia."
        >
            <line x1="26" y1="30" x2="26" y2="298" className={styles.lineSoft} />
            {STEPS.map((s, i) => {
                const y = 30 + i * 67;
                const last = i === STEPS.length - 1;
                return (
                    <g key={s.title}>
                        <circle cx="26" cy={y} r="9" className={last ? styles.fillPrimary : styles.boxStrong} />
                        <text x="52" y={y - 2} fontSize="16" className={`${styles.text} ${styles.bold}`}>
                            {s.title}
                        </text>
                        <text x="52" y={y + 20} fontSize="14" className={styles.textMuted}>
                            {s.detail}
                        </text>
                    </g>
                );
            })}
        </svg>
    );
}
