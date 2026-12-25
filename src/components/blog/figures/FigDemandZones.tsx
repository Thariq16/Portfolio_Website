import styles from './figures.module.css';

const ZONES = [
    { x: 10, title: 'Compounds', status: 'Already happening', note: ['ABB chargers in', 'a Riyadh compound'], strong: true },
    { x: 185, title: 'Campuses', status: 'Hypothesis', note: ['Dense population,', 'short daily trips'], strong: false },
    { x: 360, title: 'Dense districts', status: 'Hypothesis', note: ['Two-wheeler', 'delivery fleets'], strong: false },
];

export default function FigDemandZones() {
    return (
        <svg
            className={styles.svg}
            viewBox="0 0 520 250"
            role="img"
            aria-label="Three places EV charging demand may sit in Saudi Arabia: compounds, campuses and dense districts, all depending on one operational layer: who owns and services the chargers."
        >
            {ZONES.map((z) => (
                <g key={z.title}>
                    <rect x={z.x} y="10" width="150" height="130" rx="4" className={z.strong ? styles.boxStrong : styles.boxDashed} />
                    <text x={z.x + 75} y="42" textAnchor="middle" fontSize="17" className={`${styles.text} ${styles.bold}`}>
                        {z.title}
                    </text>
                    <text
                        x={z.x + 75}
                        y="68"
                        textAnchor="middle"
                        fontSize="11.5"
                        className={`${styles.mono} ${z.strong ? styles.textPrimary : styles.textMuted}`}
                    >
                        {z.status.toUpperCase()}
                    </text>
                    <text x={z.x + 75} y="96" textAnchor="middle" fontSize="13.5" className={styles.textMuted}>
                        {z.note[0]}
                    </text>
                    <text x={z.x + 75} y="115" textAnchor="middle" fontSize="13.5" className={styles.textMuted}>
                        {z.note[1]}
                    </text>
                    <line x1={z.x + 75} y1="140" x2={z.x + 75} y2="170" className={styles.lineDash} />
                </g>
            ))}

            <rect x="10" y="170" width="500" height="64" rx="4" className={styles.boxStrong} />
            <text x="260" y="196" textAnchor="middle" fontSize="12" className={`${styles.mono} ${styles.textPrimary}`}>
                THE OPEN PRODUCT PROBLEM
            </text>
            <text x="260" y="218" textAnchor="middle" fontSize="16" className={`${styles.text} ${styles.bold}`}>
                Who owns and services the chargers?
            </text>
        </svg>
    );
}
