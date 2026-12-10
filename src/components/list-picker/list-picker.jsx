import styles from "./list-picker.module.css";
import ShowSelected from "../show-selected/show-selected";

function ListPicker({ list,setSelected, selected, title }) {

    function handleClick(value) {
        setSelected(selected === value ? null : value);
    }

    return (
        <section className={styles.filterSection}>
            <details className={styles.filterDetails} open>
                <summary className={styles.filterHeader}>
                    <span>{title}</span>
                    <ShowSelected text={selected}/>
                </summary>

                <fieldset className={styles.areaList}>
                    <legend className={styles.visuallyHidden}>Areas</legend>

                    {list.map((data) => (
                        <label key={data} className={styles.area}>
                            <input
                                type="radio"
                                name={title}
                                value={data}
                                checked={selected === data}
                                onClick={() => handleClick(data)} 
                                onChange={() => { }}
                            />
                            <span className={styles.chip}>{data}</span>
                        </label>
                    ))}
                </fieldset>
            </details>
        </section>
    );
}

export default ListPicker;