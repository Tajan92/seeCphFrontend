import SecondarySetup from "../../components/secondary-setup/secondary-setup";
import SearchAndFilter from "../../components/search-and-filter/search-and-filter";
import FilteredEvents from "../filtered-events/filtered-event";
import { useState, useEffect } from "react";
import { fetchData } from "../../util/fetch";
import { getToday, toYearMonthDay } from "../../util/dates";
import { UrlBuilder } from "../../util/urlBuilder";

function SetupFindEvents() {

    const defaultUrl = "/events?"
    const [startDate, endDate] = getToday();

    const [chosenUrl, setChosenUrl] = useState(`${defaultUrl}startDate=${toYearMonthDay(startDate)}&endDate=${""}`);
    
    const [events, setEvents] = useState([])
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);

    // const url = `${chosenUrl}&pageSize=24&page=${page}`;

    useEffect(() => {
        fetchData(chosenUrl,data => {setEvents(data.content);if (data.totalPages) setTotalPages(data.totalPages);},"GET").catch(() => {});}, [chosenUrl, page]);
    
        const changeFilter = (startDate, endDate, category, area) => {
            setChosenUrl(() => UrlBuilder(startDate, endDate, category, area, page, 24));
            setPage(1);
    };

    return ( 
        <>
            <SecondarySetup box1={<SearchAndFilter urlBuilder={changeFilter} />} box2={<FilteredEvents listOfEvents={events} page={page} setPage={setPage} totalPages={totalPages}/>} />
        </>
     );
};

export default SetupFindEvents;