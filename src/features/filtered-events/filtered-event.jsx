import PageShift from "../../components/page-shift/page-shift";
import EventBoxSmall from "../../components/event-box-small/event-box-small";
import styles from "./filtered-events.module.css";

function FilteredEvents({ listOfEvents, page, setPage, totalPages }) {

    return (
        <>
             <div className={styles.filteredEventBox}>
                {listOfEvents.map((e) => (<EventBoxSmall event={e} key={e.id}/> ))}
            </div>
            <PageShift page={page} setPage={setPage} totalPages={totalPages} />
        </>
     );
}

export default FilteredEvents;