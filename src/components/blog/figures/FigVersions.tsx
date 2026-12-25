import styles from './figures.module.css';

const VERSIONS = [
    { tag: 'MVP', text: 'Excel workbook' },
    { tag: 'V0.1', text: 'Lovable web app: visualisation' },
    { tag: 'V0.2', text: 'Lovable: entry and visualisation' },
    { tag: 'V0.3', text: 'Moved to my own Supabase project' },
    { tag: 'NEXT', text: 'Automate what can be automated' },
];

export default function FigVersions() {
    return (
        <svg
            className={styles.svg}
            viewBox="0 0 520 290"
            role="img"
            aria-label="The platform's build history as a staircase: an Excel workbook, then a Lovable web app for visualisation, then Lovable for data entry and visualisation, then a move to a self-managed Supabase project, then automating what can be automated."
        >
            {VERSIONS.map((v, i) => {
                const x = 10 + i * 38;
                const y = 10 + i * 54;
                const last = i === VERSIONS.length - 1;
                return (
                    <g key={v.tag}>
                        <rect x={x} y={y} width="340" height="44" rx="4" className={last ? styles.boxDashed : i === 3 ? styles.boxStrong : styles.box} />
                        <text x={x + 14} y={y + 27} fontSize="12" className={`${styles.mono} ${last ? styles.textMuted : styles.textPrimary} ${styles.bold}`}>
                            {v.tag}
                        </text>
                        <text x={x + 62} y={y + 27} fontSize="14" className={styles.text}>
                            {v.text}
                        </text>
                    </g>
                );
            })}
        </svg>
    );
}
