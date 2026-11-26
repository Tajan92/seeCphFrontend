import './event-highlight-large.css'

function EventHighlightLarge({ event }) {
    console.log(event)
    return ( 
        <div className="event-highlight-box">
            <img className='event-img' src={event.primaryImageUrl} alt="Nyhavn"></img>
            <h3 className="event-category">{event.category}</h3>
            <h4 className="event-title">{event.title}</h4>
            <div className='event-info-box'>
                <div className='event-info-1'>
                    <h3>Date</h3>
                    <h3>Time</h3>
                    <h3>Place</h3>
                </div>
                <div className='event-info-2'>
                    <h3 className="event-address">{event.startDate}</h3>
                    <h3 className="event-address">{event.startTime}</h3>
                    <h3 className="event-address">{event.address}, {event.postal} {event.city}</h3>
                </div>
            </div>
            <svg className='event-turn' xmlns="http://www.w3.org/2000/svg" width="3em" height="3em" viewBox="0 0 24 24">
                <path d="M0 0h24v24H0z" fill="none" />
                <g fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2">
                <path d="M12 2C17.5228 2 22 6.4771 22 12C22 17.5228 17.5228 22 12 22C6.4771 22 2 17.5228 2 12C2 6.4771 6.4771 2 12 2Z" />
                <path d="M15.9167 10.5L11.0797 10.5C9.3788 10.5 8 11.8431 8 13.5C8 15.1569 9.3788 16.5 11.0797 16.5L13.1063 16.5M12.8375 7.1909L16 10.5L12.8375 13.8091" />
                </g>
            </svg>
        </div>
     );
}

export default EventHighlightLarge;