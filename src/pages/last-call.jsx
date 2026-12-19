import SecondarySetup from "../components/secondary-setup/secondary-setup";
import LastCallLeft from "../features/last-call/last-call-left/last-call-left";
import FilteredEvents from "../features/events/filtered-events/filtered-event";
import { useState, useEffect } from "react";
import { fetchData } from "../util/api/fetch.js";
import { getToday, toYearMonthDay } from "../util/dates";

function LastCall() {

    const [startDate, endDate] = getToday();

    const [chosenUrl, setChosenUrl] = useState(`/events?startDate=${toYearMonthDay(startDate)}&endDate=${toYearMonthDay(endDate)}`);
    const [events, setEvents] = useState([])
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
 
    const url = `${chosenUrl}&pageSize=24&page=${page}`;
    useEffect(() => {              
        fetchData(url, data => { setEvents(data.content ?? []); if (data.totalPages) setTotalPages(data.totalPages); }, "GET")
            .catch(() => { });
    }, [chosenUrl, page]);

    const changeFilter = (newUrl) => {
        setChosenUrl(newUrl);
        setPage(1);
    };

    return ( 
        <>
            <SecondarySetup box1={<LastCallLeft setUrl={changeFilter} />} box2={<FilteredEvents listOfEvents={events} page={page} setPage={setPage} totalPages={totalPages} />} />
        </>
     );
}

export default LastCall;