import styles from "./create-event.module.css";
import EventInfo from "../event-form/event-info/event-info";
import { fetchData } from "../../util/api/fetch.js";
import facade from "../../util/api/apiFacade.js";

function CreateEvent() {

    const createEvent = (eventData) =>
        fetchData("/events", () => {}, "POST", eventData, facade.getToken());

    return (
        <div className={styles.page}>
            <div className={styles.content}>
                <div className={styles.intro}>
                    <h1 className={styles.title}>Create event</h1>
                    <p className={styles.subtitle}>Fill in the details about your event.</p>
                </div>
                <EventInfo submitText="Create event" onSubmit={createEvent} />
            </div>
        </div>
    );
}

export default CreateEvent;