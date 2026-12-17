import styles from "./true-false-pill.module.css";

function TrueFalsePill({ free, setFree }) {
    return ( 
        <label className={styles.switchRow}>
            <input
                className={styles.switchInput}
                type="checkbox"
                name="free"
                role="switch"
                checked={free}
                onChange={(boolean) => setFree(boolean.target.checked)}
            />
            <span className={styles.track}>
                <span className={styles.knob} />
            </span>
            Is this event free?
        </label>
     );
}

export default TrueFalsePill;