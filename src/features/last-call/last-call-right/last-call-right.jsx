import EventBoxSmall from "../../../components/event-box-small/event-box-small";
import styles from "./last-call-right.module.css"

function LastCallRight({ lastCallEvents }) {

    return ( 
        <div className={styles.lastCallBox}>
            {lastCallEvents.map((e) => (<EventBoxSmall event={e} key={e.id}/> ))}
        </div>
     );
}

export default LastCallRight;