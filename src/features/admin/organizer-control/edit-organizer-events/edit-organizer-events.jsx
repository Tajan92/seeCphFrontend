import { useState, useEffect } from "react";
import facade from "../../../../util/api/apiFacade";
import { fetchData } from "../../../../util/api/fetch";
import FilteredEvents from "../../../events/filtered-events/filtered-event";
import EditEvent from "../../../edit-event/edit-event";
import styles from "./edit-organizer-events.module.css";

function EditOrganizerEvents({ selected }) {
    const [events, setEvents] = useState([])
    const [event, setEvent] = useState(null);
    const [eventId, setEventId] = useState(null);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState("");
    useEffect(() => {
    if (!selected?.id) return;
        fetchData(`/organizers/${selected.id}/events`, data => { setEvents(data.content); if (data.totalPages) setTotalPages(data.totalPages); }, "GET", null, facade.getToken())
            .catch(() => { });
    }, [selected?.id]);

    useEffect(() => {
        if (!eventId) return;
        fetchData(`/events/${eventId}?page=${page}`,data => { setEvent(data) }, "GET", null, facade.getToken() ).catch(() => { });
    }, [eventId, page]);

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

export default EditOrganizerEvents;