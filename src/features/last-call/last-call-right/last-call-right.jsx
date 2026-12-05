import EventBoxSmall from "../../../components/event-box-small/event-box-small";
import styles from "./last-call-right.module.css"
import PageShift from "../../../components/page-shift/page-shift";

function LastCallRight({ lastCallEvents, page, setPage, totalPages }) {

    return (
        <>
            <PageShift page={page} setPage={setPage} totalPages={totalPages} />
            <div className={styles.lastCallBox}>
                {lastCallEvents.map((e) => (<EventBoxSmall event={e} key={e.id}/> ))}
            </div>
            <PageShift page={page} setPage={setPage} totalPages={totalPages} />
        </>
     );
}

export default LastCallRight;