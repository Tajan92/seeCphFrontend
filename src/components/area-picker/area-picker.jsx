import styles from "./area-picker.module.css";
import ShowSelected from "../show-selected/show-selected";

// const AREAS = [
//     "Indre By",
//     "Nørrebro",
//     "Vesterbro",
//     "Østerbro",
//     "Frederiksberg",
//     "Amager",
//     "Valby",
//     "Nordvest",
// ];

function AreaPicker({areas}) {
    return (
        <section className={styles.filterSection}>
            <details className={styles.filterDetails} open>
                <summary className={styles.filterHeader}>
                    <span>Area</span>
                    <ShowSelected text={"Nørrebro"}/>
                </summary>

                <fieldset className={styles.areaList}>
                    <legend className={styles.visuallyHidden}>Areas</legend>

                    {areas.map((area) => (
                        <label key={area} className={styles.area}>
                            <input type="checkbox" name="area" value={area} />
                            <span className={styles.chip}>{area}</span>
                        </label>
                    ))}
                </fieldset>
            </details>
        </section>
    );
}

export default AreaPicker;