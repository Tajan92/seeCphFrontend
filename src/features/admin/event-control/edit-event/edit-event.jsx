import EventInfo from "../../../event-form/event-info/event-info";
import { fetchData } from "../../../../util/api/fetch.js";
import facade from "../../../../util/api/apiFacade.js";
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