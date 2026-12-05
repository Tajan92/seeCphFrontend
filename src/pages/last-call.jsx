import SecondarySetup from "../components/secondary-setup/secondary-setup";
import LastCallLeft from "../features/last-call/last-call-left/last-call-left";
import LastCallRight from "../features/last-call/last-call-right/last-call-right";
import { useState, useEffect } from "react";
import { fetchData } from "../util/fetch";

function LastCall() {

    const today = new Date().toLocaleDateString("sv-SE");

    const [chosenUrl, setChosenUrl] = useState(`/events?startDate=${today}&endDate=${today}`);
    const [events, setEvents] = useState([])
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
 
    const url = `${chosenUrl}&pageSize=24&page=${page}`;
    useEffect(() => {
                 

    fetchData(url,data => {setEvents(data.content);if (data.totalPages) setTotalPages(data.totalPages);},"GET").catch(() => {});}, [chosenUrl, page]);

    const changeFilter = (newUrl) => {
        setChosenUrl(newUrl);
        setPage(1);
    };

    return ( 
        <>
            <SecondarySetup box1={<LastCallLeft setUrl={changeFilter} page={page} />} box2={<LastCallRight lastCallEvents={events} page={page} setPage={setPage} totalPages={totalPages} />} />
        </>
     );
}

export default LastCall;