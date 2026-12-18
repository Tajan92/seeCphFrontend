import EventInfo from "../../../event-form/event-info/event-info";
import { fetchData } from "../../../../util/api/fetch.js";
import facade from "../../../../util/api/apiFacade.js";
import DeleteBtn from "../../../../components/delete-btn/delete-btn.jsx";
import styles from "./edit-event.module.css";

function EditEvent({ event, setEvent }) {
    const updateEvent = (eventData) =>
        fetchData(`/events/${event.id}`, () => {}, "PUT", eventData, facade.getToken())
            .then(() => setEvent(null));

    const deleteEvent = () => {
        if (!confirm(`Delete "${event.title}"? This can't be undone.`)) return;
        fetchData(`/events/${event.id}`, () => {}, "DELETE", null, facade.getToken())
            .then(() => setEvent(null))
            .catch(() => {});
    };

    return (
        <div className={styles.wrapper}>
            <div className={styles.deletePosition}>
                <DeleteBtn onClick={deleteEvent} />
            </div>
            <EventInfo submitText="Update event" onSubmit={updateEvent} event={event} />
        </div>
    );
}

export default EditEvent;