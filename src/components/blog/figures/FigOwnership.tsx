import styles from './figures.module.css';

function Arrow({ x, y }: { x: number; y: number }) {
    return (
        <g>
            <line x1={x} y1={y} x2={x + 24} y2={y} className={styles.line} />
            <polygon points={`${x + 24},${y - 5} ${x + 33},${y} ${x + 24},${y + 5}`} className={styles.arrowHead} />
        </g>
    );
}

export default function FigOwnership() {
    return (
        <svg
            className={styles.svg}
            viewBox="0 0 520 308"
            role="img"
            aria-label="Phase one: the company owns the batteries and riders pay per swap. Phase two: the community funds batteries through tokens, the batteries earn revenue, and revenue is shared with holders."
        >
            <text x="10" y="20" fontSize="12" className={`${styles.mono} ${styles.textMuted}`}>
                PHASE 1 · SELL SWAPS
            </text>
            <rect x="10" y="32" width="150" height="72" rx="4" className={styles.box} />
            <text x="85" y="62" textAnchor="middle" fontSize="14.5" className={styles.text}>
                Company owns
            </text>
            <text x="85" y="82" textAnchor="middle" fontSize="14.5" className={styles.text}>
                the batteries
            </text>
            <Arrow x={163} y={68} />
            <rect x="205" y="32" width="150" height="72" rx="4" className={styles.box} />
            <text x="280" y="62" textAnchor="middle" fontSize="14.5" className={styles.text}>
                Riders pay
            </text>
            <text x="280" y="82" textAnchor="middle" fontSize="14.5" className={styles.text}>
                per swap
            </text>

            <line x1="10" y1="132" x2="510" y2="132" className={styles.lineDash} />

            <text x="10" y="158" fontSize="12" className={`${styles.mono} ${styles.textPrimary}`}>
                PHASE 2 · SELL ENERGY AS A SERVICE
            </text>
            <rect x="10" y="170" width="150" height="80" rx="4" className={styles.boxStrong} />
            <text x="85" y="198" textAnchor="middle" fontSize="14.5" className={`${styles.text} ${styles.bold}`}>
                Community funds
            </text>
            <text x="85" y="218" textAnchor="middle" fontSize="14.5" className={`${styles.text} ${styles.bold}`}>
                batteries
            </text>
            <text x="85" y="238" textAnchor="middle" fontSize="12.5" className={styles.textMuted}>
                via battery tokens
            </text>
            <Arrow x={163} y={210} />
            <rect x="205" y="170" width="150" height="80" rx="4" className={styles.boxStrong} />
            <text x="280" y="200" textAnchor="middle" fontSize="14.5" className={`${styles.text} ${styles.bold}`}>
                Batteries earn
            </text>
            <text x="280" y="220" textAnchor="middle" fontSize="14.5" className={`${styles.text} ${styles.bold}`}>
                revenue
            </text>
            <Arrow x={358} y={210} />
            <rect x="400" y="170" width="110" height="80" rx="4" className={styles.boxStrong} />
            <text x="455" y="200" textAnchor="middle" fontSize="14.5" className={`${styles.text} ${styles.bold}`}>
                Revenue
            </text>
            <text x="455" y="220" textAnchor="middle" fontSize="14.5" className={`${styles.text} ${styles.bold}`}>
                shared
            </text>

            <text x="260" y="278" textAnchor="middle" fontSize="13.5" className={styles.textMuted}>
                The job changes from running a network
            </text>
            <text x="260" y="297" textAnchor="middle" fontSize="13.5" className={styles.textMuted}>
                to managing an asset others hold a stake in.
            </text>
        </svg>
    );
}
