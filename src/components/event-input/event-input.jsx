import styles from "../../features/create-event/event-info/event-info.module.css"

function EventInput({ title, type, name, className, placeholder, hint }) {
    return ( 
            <label className={styles.label}>
                {title}
                <input className={className} type={type} name={name} placeholder={placeholder} required/>
                <span className={styles.hint}>{hint}</span>
            </label>
     );
}

export default EventInput;