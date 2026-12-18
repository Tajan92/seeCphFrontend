import styles from "./event-control.module.css"
import { useState, useEffect } from "react";
import { fetchData } from "../../../util/api/fetch.js";
import facade from "../../../util/api/apiFacade.js";
import FilteredEvents from "../../events/filtered-events/filtered-event";
import EditEvent from "../../edit-event/edit-event";

function EventControl() {
    const [events, setEvents] = useState([])
    const [event, setEvent] = useState(null);
    const [eventId, setEventId] = useState(null);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState("");

    useEffect(() => {
        fetchData("/events/mine", data => { setEvents(data.content); if (data.totalPages) setTotalPages(data.totalPages); }, "GET", null, facade.getToken() ).catch(() => { });
    }, [event]);

    useEffect(() => {
        if (!eventId) return;
        fetchData(`/events/${eventId}`, data => { setEvent(data) }, "GET", null, facade.getToken() ).catch(() => { });
    }, [eventId]);

    return ( 
        <div className={styles.box}>
            <div className={styles.upperBox}>
                {event ? (<EditEvent key={event.id} event={event} setEvent={(value) => { setEvent(value); if (!value) setEventId(null);}} />) : (<p>Choose an event to edit</p>)}
            </div>
            <div className={styles.lowerBox}>
                <FilteredEvents listOfEvents={events} page={page} setPage={setPage} totalPages={totalPages} addEditBtn={true} setEventId={setEventId}/>
            </div>
        </div>
     );
}

export default EventControl;