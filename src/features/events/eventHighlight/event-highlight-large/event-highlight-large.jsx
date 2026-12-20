import { useState } from "react";
import './event-highlight-large.css'
import Arrow from '../../../../components/arrow/arrow.jsx';
import categoryCorrection from '../../../../util/categoryCorrection.js';
import EventDescription from "../../event-box-small/event-description/event-description";

function EventHighlightLarge({ event, setAutoRun}) {
    const [turned, setTurned] = useState(false);
    const [, month, day] = event.startDate.split("-");
    const monthText = new Date(2000, month - 1).toLocaleString("da-DK", { month: "long" });
    const time = event.startTime?.slice(0, 5);
    const shortMonth = monthText.slice(0,3)
    const showEventCard = () => { setTurned(false), setAutoRun(true)};
    const fill = { width: "100%", height: "100%", aspectRatio: "auto" };

    if (turned) {
        return (     
        <div className="event-highlight-size">
            <EventDescription event={event} showEventCard={showEventCard} style={fill} />
        </div>
        );
    }

    return (
    <div className="event-highlight-size">
        <div className="event-highlight-box">
            <div className="event-image-box">
                <img className="event-img" src={event.primaryImageUrl} alt="" />
                <span className="event-category">{categoryCorrection(event.category)}</span>
            </div>
            <div className="event-info-box">
                <div className="event-info-1">
                    <h6 className="highlight-box-large-size-1">{day}</h6>
                    <h6 className="highlight-box-large-size-2">{shortMonth}</h6>
                </div>
                <div className="event-info-2">
                    <h6 className="highlight-box-large-size-3">{event.title}</h6>
                    <h6 className="highlight-box-large-size-4">{event.address}</h6>
                    <h6 className="highlight-box-large-size-4">{event.city} {time}</h6>
                </div>
            </div>
                <Arrow name="event-turn" click={() => { setTurned(true), setAutoRun(false) }} />
        </div>
    </div>
    );
}

export default EventHighlightLarge;