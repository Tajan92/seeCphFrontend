import { useState } from "react";
import EventCard from "./event-card/event-card";
import EventDescription from "./event-description/event-description";

function EventBoxSmall({ event, addEditBtn, onClick }) {
    const [turn, setTurn] = useState(false);
    const showDescription = () => setTurn(true);
    const showEventCard = () => setTurn(false);

    return !turn ? (
        <EventCard event={event} showDescription={showDescription} addEditBtn={addEditBtn} onClick={onClick} />
    ) : (
        <EventDescription event={event} showEventCard={showEventCard}/>
    );
}

export default EventBoxSmall;