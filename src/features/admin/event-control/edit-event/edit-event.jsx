import EventInfo from "../../../event-info/event-info";
import { fetchData } from "../../../../util/fetch";
import facade from "../../../../apiFacade";
import styles from "../../../create-event/create-event.module.css"

function EditEvent({event, setEvent}) {
    
    const updateEvent = (eventData) => {
        return fetchData(`/events/${event.id}`, () => { }, "PUT", eventData, facade.getToken())
            .then(() => setEvent(null));
    }

    return (
        <div className={styles.page}>
            <div className={styles.content}>
                <EventInfo submitText="Update event" onSubmit={updateEvent} event={event} />
            </div>
        </div>
    );
}

export default EditEvent;