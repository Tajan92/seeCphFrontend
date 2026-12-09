import styles from "./date-quick-select.module.css"

function DateQuickSelect({text}) {
    return ( 
         <label className={styles.quickDate}>
            <input type="radio" name="when" value="weekend" />
            <span>{text}</span>
        </label>
     );
}

export default DateQuickSelect;