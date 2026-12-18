import Arrow from "../../../../components/arrow/arrow.jsx";
import styles from "../event-box-small.module.css";
import categoryCorrection from "../../../../util/categoryCorrection.js";
import EditBtn from "../../../../components/edit-btn/edit-btn.jsx";
function EventCard({ event, showDescription, addEditBtn, onClick }) {
    const [, month, day] = event.startDate != null ? event.startDate.split("-") : "";
    const monthText = new Date(2000, month - 1).toLocaleString("en-GB", { month: "short" });
    return ( 
        <>
            <div className={styles.eventBox}>
                <div className={styles.imagebox}>
                    <span>{categoryCorrection(event.category)}</span>
                    <img src={event.primaryImageUrl} alt="" />
                </div>
                <div className={styles.infoBox}>
                    <div className={styles.box1}>
                        <h2 className={styles.day}>{day}</h2>
                        <h3 className={styles.month}>{monthText}</h3>
                    </div>
                        <div className={styles.box2}>
                        <h5 className={styles.title}>{event.title}</h5>
                        <h5 className={styles.textBold}>{event.address}</h5>
                        <h5 className={styles.text}>{event.area} {event.startTime != null ? event.startTime.slice(0, 5) : ""}</h5>
                    </div>
                </div>
                <Arrow name={styles.turn} click={showDescription} />
                {addEditBtn ? <EditBtn onClick={onClick} /> : null}
             </div>
        </>
     );
}

export default EventCard;