import SecondarySetup from "../components/secondary-setup/secondary-setup";
import LastCallLeft from "../features/last-call/last-call-left/last-call-left";
import LastCallRight from "../features/last-call/last-call-right/last-call-right";
import { useState, useEffect } from "react";
import { fetchData } from "../util/fetch";

function LastCall() {

    const [chosenUrl, setChosenUrl] = useState("");
    const [lastCallEvents, setLastCallEvents] = useState([])
    
    useEffect(() => {
            if (!chosenUrl) return;
            fetchData(chosenUrl, data => setLastCallEvents(data), "GET");
        }, [chosenUrl]);
    
    return ( 
        <>
            <SecondarySetup box1={<LastCallLeft setUrl={setChosenUrl} />} box2={<LastCallRight lastCallEvents={lastCallEvents} />} />
        </>
     );
}

export default LastCall;