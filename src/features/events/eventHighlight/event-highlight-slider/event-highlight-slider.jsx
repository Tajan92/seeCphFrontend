import { useState, useEffect, useEffectEvent } from "react";
import EventHighlightLarge from "../event-highlight-large/event-highlight-large.jsx";
import EventHighlightSmall from "../event-highlight-small/event-highlight-small.jsx";
import { fetchData } from "../../../../util/api/fetch.js";
import './event-highlight-slider.css'

function EventHighlightSlider() {
    const [count, setCount] = useState(0);
    const [allHighlightedEvents, setAllHighlightedEvents] = useState([])
    const [autoRun, setAutoRun] = useState(true);
    const total = allHighlightedEvents.length;
    useEffect(() => {
    fetchData(`/events/highlights`, data => setAllHighlightedEvents(data), "GET");
    }, []);

    const onTick = useEffectEvent(() => {
        if (!autoRun) return;
        setCount((count + 3) % total);
    });

    useEffect(() => {
        const id = setInterval(() => {
         onTick();
        }, 15000);
        return () => {
        clearInterval(id);
        };
    }, []);

    const [one, two, three] = shownHighlights();
    

    function shownHighlights() {
        const allEvents = allHighlightedEvents.sort((a,b) => a.startDate.localeCompare(b.startDate) || a.startTime.localeCompare(b.startTime));
        const threeEvents = [];
        
        
        threeEvents.push(allEvents[count]);
        threeEvents.push(allEvents[(count+1) % total]);
        threeEvents.push(allEvents[(count+2) % total]);

        return threeEvents;
    }

    const add = () => setCount((count + 3) % total);
    const deduct = () => setCount((count - 3 + total) % total);
    
    if (allHighlightedEvents.length === 0) return null;
    if (count == null) return null;

    return ( 
        <div className="second-screen-box">
            <div className="arrows">
                <button className="arrow-btn" onClick={deduct}>
                    <svg className="left-arrow" xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48" fill="none">
                        <path className="arrow-circle" d="M2 24C2 36.1506 11.8494 46 24 46C36.1506 46 46 36.1506 46 24C46 11.8494 36.1506 2 24 2C11.8494 2 2 11.8494 2 24Z" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#383838"/>
                        <path className="arrow-icon" d="M27.3 15.2L18.5 24L27.3 32.8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="white"/>
                    </svg>
                </button>
                <button className="arrow-btn" onClick={add}>
                    <svg className="right-arrow" xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48" fill="none">
                        <path className="arrow-circle" d="M46 24C46 11.8494 36.1506 2 24 2C11.8494 2 2 11.8494 2 24C2 36.1506 11.8494 46 24 46C36.1506 46 46 36.1506 46 24Z" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#383838"/>
                        <path className="arrow-icon" d="M20.7 32.8L29.5 24L20.7 15.2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="white"/>
                    </svg>
                </button>
            </div>
            <div className="slider-box">
                <EventHighlightLarge event={one} key={one.id} setAutoRun={setAutoRun} />
                <div className="highlightboxes-small">
                    <EventHighlightSmall color="#FFC94A" event={two} key={ two.id } setAutoRun={setAutoRun}/>
                    <EventHighlightSmall color="#C8A2FF" event={three} key={ three.id } setAutoRun={setAutoRun}/>
                </div>
            </div>
        </div>
     );
}

export default EventHighlightSlider;