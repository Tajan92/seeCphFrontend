import styles from "./create-event.module.css";
import EventInfo from "./event-info/event-info";

function CreateEvent() {
    return (
        <form className={styles.page}>
            <div className={styles.content}>
                <div className={styles.intro}>
                    <h6 className={styles.title}>Create event</h6>
                    <p className={styles.subtitle}>Fill in the details. The preview on the right shows how your event appears on seeCph.</p>
                </div>
                <div className={styles.columns}>
                    <div className={styles.form}>
                        <EventInfo />
                    </div>
                </div>  
            </div>
        </form>
    );
}

export default CreateEvent;