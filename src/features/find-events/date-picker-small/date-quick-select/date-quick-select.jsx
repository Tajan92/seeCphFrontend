import styles from "./date-quick-select.module.css"

function DateQuickSelect({ text, onClick, checked }) {
    return ( 
         <label className={styles.quickDate}>
            <input type="radio" name="when" value="weekend" checked={checked} onClick={onClick} onChange={() => { }}/>
            <span>{text}</span>
        </label>
     );
}

export default DateQuickSelect;