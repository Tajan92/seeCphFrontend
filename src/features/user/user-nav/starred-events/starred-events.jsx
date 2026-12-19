import { useState, useEffect } from "react";
import { fetchData } from "../../../../util/api/fetch";
import facade from "../../../../util/api/apiFacade";
import FilteredEvents from "../../../events/filtered-events/filtered-event";
import styles from "./starred-events.module.css";

function StarredEvents() {
    const [page, setPage] = useState(1);
    const [events, setEvents] = useState([]);
    const [eventId, setEventId] = useState(null);

    useEffect(() => {
        fetchData("/users/my/liked", data => { setEvents(data ?? []) }, "GET", null, facade.getToken())
            .catch(() => { });
    }, []);
    
    const removedUnStarred = (id) => {
        setEvents(events.filter((e) => e.id !== id))
    }
    
    return ( 
        <>
            <div className={styles.lowerBox}>
                <FilteredEvents listOfEvents={events} page={page} setPage={setPage} addEditBtn={true} setEventId={setEventId} removedUnStarred={removedUnStarred} />
            </div>
        </>
     );
}

export default StarredEvents;