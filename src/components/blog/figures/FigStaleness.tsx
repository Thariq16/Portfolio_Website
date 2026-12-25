import styles from './figures.module.css';

function MapCard({ x, y, label, caption }: { x: number; y: number; label?: string; caption: string }) {
    return (
        <g>
            <rect x={x} y={y} width="240" height="112" rx="4" className={styles.boxCard} />
            <line x1={x + 20} y1={y + 70} x2={x + 220} y2={y + 70} className={styles.lineSoft} />
            <line x1={x + 120} y1={y + 12} x2={x + 120} y2={y + 100} className={styles.lineSoft} />
            <circle cx={x + 120} cy={y + 44} r="11" className={styles.fillPrimary} />
            <circle cx={x + 120} cy={y + 44} r="4" className={styles.box} />
            {label && (
                <g>
                    <rect x={x + 56} y={y + 80} width="128" height="22" rx="11" className={styles.boxStrong} />
                    <text x={x + 120} y={y + 95} textAnchor="middle" fontSize="12" className={`${styles.textPrimary} ${styles.bold}`}>
                        {label}
                    </text>
                </g>
            )}
            <text x={x + 120} y={y + 132} textAnchor="middle" fontSize="13" className={styles.textMuted}>
                {caption}
            </text>
        </g>
    );
}

export default function FigStaleness() {
    return (
        <svg
            className={styles.svg}
            viewBox="0 0 520 362"
            role="img"
            aria-label="Illustrative mock-up. Today, a driver pin updated 4 seconds ago and one updated 94 seconds ago look identical. With a staleness label, the rider can tell them apart."
        >
            <text x="10" y="18" fontSize="12" className={`${styles.mono} ${styles.textMuted}`}>
                TODAY: THE TWO PINS LOOK THE SAME
            </text>
            <MapCard x={10} y={28} caption="Updated 4 s ago" />
            <MapCard x={270} y={28} caption="Updated 94 s ago" />

            <text x="10" y="205" fontSize="12" className={`${styles.mono} ${styles.textPrimary}`}>
                WITH A STALENESS LABEL
            </text>
            <MapCard x={10} y={215} label="updated 4s ago" caption="Live" />
            <MapCard x={270} y={215} label="updated 94s ago" caption="Stale: worth a second look" />
        </svg>
    );
}
