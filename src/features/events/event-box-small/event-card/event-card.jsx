import Arrow from "../../../../components/arrow/arrow.jsx";
import styles from "../event-box-small.module.css";
import categoryCorrection from "../../../../util/categoryCorrection.js";
import EditBtn from "../../../../components/edit-btn/edit-btn.jsx";
import facade from "../../../../util/api/apiFacade.js";
import Starred from "../../../../components/star/starred/starred.jsx";
import UnStarred from "../../../../components/star/un-starred/un-starred.jsx";
import { useEffect, useState } from "react";
import { fetchData } from "../../../../util/api/fetch.js";

function EventCard({ event, showDescription, addEditBtn, onClick, removedUnStarred }) {
    const [, month, day] = event.startDate != null ? event.startDate.split("-") : "";
    const monthText = new Date(2000, month - 1).toLocaleString("en-GB", { month: "short" });
    const [starred, setStarred] = useState(false);

    useEffect(() => {
        if (facade.getRole() !== "ATTENDEE") return;

        fetchData("/users/my/liked", (data) => setStarred((data ?? []).some((liked) => liked.id === event.id)), "GET", null, facade.getToken())
            .catch((err) => console.error("Fetching liked events failed:", err));
        
    }, [event.id]);

    const toggleStarred = (change, id) => {
        if (change) {
           fetchData(`/users/my/liked/${id}`, () => {setStarred(true)}, "POST", null, facade.getToken())
                .catch(() => { }); 
        }
        if (!change) {
            fetchData(`/users/my/liked/${id}`, () => {setStarred(false), removedUnStarred(id)}, "DELETE", null, facade.getToken())
                .catch(() => { });
        }
    }


    return ( 
        <div className={styles.wrapper}>
            {facade.getRole() === "ATTENDEE" && (
                starred ?  <Starred onClick={ () => toggleStarred(false, event.id)} />  : <UnStarred onClick={() => toggleStarred(true, event.id)} />  
            )}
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
        </div>
     );
}

export default EventCard;