import './event-highlight-large.css'

function EventHighlightLarge({ event }) {
     const [year, month, day] = event.startDate.split("-");

    const monthText = new Date(2000, month - 1).toLocaleString("da-DK", { month: "long" });
    const time = event.startTime.slice(0, 5);
    return ( 
        <div className="event-highlight-box">
            <img className='event-img' src={event.primaryImageUrl} alt="Nyhavn"></img>
            <h3 className="event-category">{event.category}</h3>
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