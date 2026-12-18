import styles from "../event-box-small.module.css";
import Close from "../../../../components/close/close.jsx";

function EventDescription({ event, showEventCard }) {
const defaultMarker = "<!-- default-message -->";

const description = event.description.endsWith(defaultMarker)
    ? event.description.slice(0, -defaultMarker.length).trimEnd() + "."
    : event.description;
    
    return ( 
        <>
            <div className={styles.turned}>
                <Close name={styles.close} click={showEventCard} />
            <div className={styles.turnedInfo}>
                <h5 className={styles.title2}>{event.title}</h5>
                    <p className={styles.description}>{description}</p>
                    <div className={styles.urlBox}>
                        <a className={styles.url} href={event.url}>{event.url}</a>
                    </div>
            </div>
        </div>
        </>
     );
}

export default EventDescription;