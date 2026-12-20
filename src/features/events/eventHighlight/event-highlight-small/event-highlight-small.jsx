import styles from "./event-highlight-small.module.css";
import categoryCorrection from "../../../../util/categoryCorrection.js";
import EventDescription from "../../event-box-small/event-description/event-description.jsx";
import { useState } from "react";
import Arrow from "../../../../components/arrow/arrow.jsx";

function EventHighlightSmall({ color, event, setAutoRun }) {
    const [, month, day] = event.startDate.split("-");
    const monthText = new Date(2000, month - 1).toLocaleString("da-DK", { month: "long" });
    const shortMonth = monthText.slice(0, 3).toLocaleUpperCase();
    const time = event.startTime?.slice(0, 5);
    const [turned, setTurned] = useState(false);
    const showEventCard = () => { setTurned(false), setAutoRun(true) };
    const fill = { width: "100%", height: "100%", aspectRatio: "auto", };

    return (
        turned ? 
        <div className={styles.eventHighlightSize}>
            <EventDescription event={event} showEventCard={showEventCard} style={fill} />
        </div>
            :
    <div className={styles.eventHighlightSize}>
        <div
            className={styles.box}
            style={{ background: `linear-gradient(to right, #0A0A0A, ${color})`, color, "--accent": color }}
        >
            <div className={styles.info}>
                <h6 className={styles.day}>{day}</h6>
                <h6 className={styles.month}>{shortMonth}</h6>
                <h6 className={styles.title}>{event.title}</h6>
                <h6 className={styles.text}>{event.address}</h6>
                <h6 className={styles.text}>{event.city}</h6>
                <h6 className={styles.text}>{time}</h6>
            </div>
            <h3 className={styles.category}>{categoryCorrection(event.category)}</h3>
            <img className={styles.img} src={event.primaryImageUrl} alt="" />
                    <Arrow name={styles.turn} click={() => { setTurned(true), setAutoRun(false) }} />
        </div>
    </div>
    );
}

export default EventHighlightSmall;