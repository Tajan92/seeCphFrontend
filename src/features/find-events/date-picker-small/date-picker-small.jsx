import styles from "./date-picker-small.module.css"
import DateQuickSelect from "./date-quick-select/date-quick-select.jsx";
import ShowSelected from "../../../components/show-selected/show-selected.jsx";
import { getToday, getTomorrow, getWeekend, stringToDK } from "../../../util/dates.js";
import { useState } from "react";

function DatePickerSmall({urlBuilder}) {
    const minDate = new Date().toLocaleDateString("sv-SE");
    const nextYear = new Date();
    nextYear.setMonth(nextYear.getMonth() + 18);
    const maxDate = nextYear.toLocaleDateString("sv-SE");
    const [selected, setSelected] = useState("");

    function selectDate(period, [startDate, endDate]) {
        const next = selected === period ? null : period;
        setSelected(next);
        urlBuilder.setStartDate(next ? startDate : null);
        urlBuilder.setEndDate(next ? endDate : null);
    }

    return (
        <>
           <section className={styles.filterSection}>
                <details className={styles.filterDetails} open>
                    <summary className={styles.filterHeader}>
                        <span>Date</span>
                        <ShowSelected text={selected} />
                    </summary>
                    <div className={styles.filterBody}>
                <input className={styles.dateInput} type="date" aria-label="Pick a date" min={minDate} max={maxDate} onChange={(e) => {const date = new Date(e.target.value); selectDate(stringToDK(e.target.value), [date, date]);}} onClick={(e) => e.target.showPicker()}/>
                        <fieldset className={styles.quickDates}>
                            <legend className={styles.visuallyHidden}>Quick dates</legend>
                            <DateQuickSelect text={"Today"} checked={selected === "Today"} onClick={() => selectDate("Today", getToday())} />
                            <DateQuickSelect text={"Tomorrow"} checked={selected === "Tomorrow"} onClick={() => selectDate("Tomorrow", getTomorrow())} />     
                            <DateQuickSelect text={"Weekend"} checked={selected === "Weekend"} onClick={() => selectDate("Weekend", getWeekend())}/>
                        </fieldset>
                    </div>
                </details>
            </section>
        </>
    );
}



export default DatePickerSmall;