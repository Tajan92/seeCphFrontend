import styles from "../event-box-small.module.css";
import Close from "../../close/close";

function EventDescription({event, showEventCard}) {
    return ( 
        <>
            <div className={styles.turned}>
                <Close name={styles.close} click={showEventCard} />
            <div className={styles.turnedInfo}>
                <h5 className={styles.title2}>{event.title}</h5>
                    <p className={styles.description}>{event.description}</p>
                    <div className={styles.urlBox}>
                        <a className={styles.url} href={event.url}>{event.url}</a>
                    </div>
            </div>
        </div>
        </>
     );
}

export default EventDescription;