import { useEffect } from "react";
import PageShift from "../../../components/page-shift/page-shift.jsx";
import EventBoxSmall from "../event-box-small/event-box-small.jsx";
import styles from "./filtered-events.module.css";

function FilteredEvents({ listOfEvents, page, setPage, totalPages, addEditBtn, setEventId, removedUnStarred }) {
    
    useEffect(() => {

    })
    
    return (
        <>
            <div className={styles.filteredEventBox}>
                {listOfEvents.length > 0 && listOfEvents.map((e) => (<EventBoxSmall event={e} key={e.id} addEditBtn={addEditBtn} onClick={() => setEventId(e.id)} removedUnStarred={removedUnStarred} />) )}
            </div>
            {listOfEvents.length <= 0 && <h2 className={styles.noEvents}>No events found</h2>}
            <PageShift page={page} setPage={setPage} totalPages={totalPages} />
        </>
     );
}

export default FilteredEvents;