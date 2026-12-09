import styles from "./date-picker-small.module.css"
import DateQuickSelect from "./date-quick-select/date-quick-select";
import ShowSelected from "../show-selected/show-selected";

function DatePickerSmall() {
    const minDate = new Date().toLocaleDateString("sv-SE");
    const nextYear = new Date();
    nextYear.setMonth(nextYear.getMonth() + 18);
    const maxDate = nextYear.toLocaleDateString("sv-SE"); 

    return (
        <>
           <section className={styles.filterSection}>
                <details className={styles.filterDetails} open>
                    <summary className={styles.filterHeader}>
                        <span>Category</span>
                        <ShowSelected text={"Tonight"} />
                    </summary>
                    <div className={styles.filterBody}>
                        <input className={styles.dateInput} type="date" aria-label="Pick a date" min={minDate} max={maxDate} onClick={e => e.target.showPicker()} />
                        <fieldset className={styles.quickDates}>
                            <legend className={styles.visuallyHidden}>Quick dates</legend>
                            <DateQuickSelect text={"Tonight"}/>
                            <DateQuickSelect text={"Tomorrow"}/>     
                            <DateQuickSelect text={"Weekend"}/>
                        </fieldset>
                    </div>
                </details>
            </section>
        </>
    );
}

export default DatePickerSmall;