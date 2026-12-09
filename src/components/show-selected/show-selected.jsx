import styles from "./show-selected.module.css"
import { useState } from "react";

function ShowSelected({ text }) {
    const [folded, setFolded] = useState(false);
    
    function change() {
        setFolded(!folded);
    }

    return ( 
        <span onClick={change} className={styles.filterHeaderRight}>
            <span className={styles.filterSummary}>{text}</span>
            {folded ? arrow : minus}
        </span>
     );
}

const arrow = (
    <svg className={styles.filterChevron} aria-hidden="true" width="18" height="18" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 9l6 6 6-6" />
    </svg>
);

const minus = (
    <svg className={styles.filterIcon} aria-hidden="true" width="18" height="18" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M5 12h14" />
    </svg>
);

export default ShowSelected;