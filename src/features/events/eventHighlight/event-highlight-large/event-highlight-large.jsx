import './event-highlight-large.css'
import Arrow from '../../../../components/arrow/arrow.jsx';
import categoryCorrection from '../../../../util/categoryCorrection.js';

function EventHighlightLarge({ event }) {
     const [year, month, day] = event.startDate.split("-");

    const monthText = new Date(2000, month - 1).toLocaleString("da-DK", { month: "long" });
    const time = event.startTime.slice(0, 5);
    return ( 
        <div className="event-highlight-box">
            <img className='event-img' src={event.primaryImageUrl} alt="Nyhavn"></img>
            <h3 className="event-category">{categoryCorrection(event.category)}</h3>
            <div className='event-info-box'>
                <div className='event-info-1'>
                    <h6 className="highlight-box-small-size-1">{day} </h6>
                </div>
                <div className='event-info-2'>
                <h6 className="highlight-box-small-size-2">{monthText}</h6>
                <h6 className="highlight-box-small-size-3">{event.title}</h6>
                <h6 className="highlight-box-small-size-4">{event.address}</h6>
                <h6 className="highlight-box-small-size-4">{event.city}</h6>
                <h6 className="highlight-box-small-size-4">{time}</h6>
                </div>
            </div>
            <Arrow name="event-turn"/>
        </div>
     );
}

export default EventHighlightLarge;