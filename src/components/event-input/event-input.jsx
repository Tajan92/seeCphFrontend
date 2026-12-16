import styles from "../../features/create-event/event-info/event-info.module.css"

function EventInput({ title, type, name, className, placeholder, hint, value, setValue }) {
    return ( 
            <label className={styles.label}>
                {title}
                <input className={className} value={value} type={type} name={name} placeholder={placeholder} required onChange={(e) => setValue(e.target.value)}/>
                <span className={styles.hint}>{hint}</span>
            </label>
     );
}

export default EventInput;