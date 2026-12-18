import "./event-highlight-small.css"
import categoryCorrection from "../../../../util/categoryCorrection.js";

function EventHighlightSmall({ color, event }) {
    const [year, month, day] = event.startDate.split("-");

    const monthText = new Date(2000, month - 1).toLocaleString("da-DK", { month: "long" });
    const time = event.startTime.slice(0, 5);
    return ( 
        <div className="highlight-box-small" style={{ background: `linear-gradient(to right, #0A0A0A , ${color})`, color: color , "--accent": color}}>
            <div className="highlight-box-small-info">
                <h6 className="highlight-box-small-size-1">{day} </h6>
                <h6 className="highlight-box-small-size-2">{monthText}</h6>
                <h6 className="highlight-box-small-size-3">{event.title}</h6>
                <h6 className="highlight-box-small-size-4">{event.address}</h6>
                <h6 className="highlight-box-small-size-4">{event.city}</h6>
                <h6 className="highlight-box-small-size-4">{time}</h6>
            </div>
            <h3 className="highlight-box-small-category">{categoryCorrection(event.category)}</h3>
            <img className="highlight-box-small-img" src={event.primaryImageUrl}></img>
            
        </div>
     );
}

export default EventHighlightSmall;