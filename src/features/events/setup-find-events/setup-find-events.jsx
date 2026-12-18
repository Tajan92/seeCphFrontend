import SecondarySetup from "../../../components/secondary-setup/secondary-setup.jsx";
import SearchAndFilter from "../../find-events/search-and-filter/search-and-filter.jsx";
import FilteredEvents from "../filtered-events/filtered-event.jsx";
import { useState, useEffect } from "react";
import { fetchData } from "../../../util/api/fetch.js";
import { UrlBuilder } from "../../../util/api/urlBuilder.js";

function SetupFindEvents() {
    const [events, setEvents] = useState([])

    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [mainCategory, setMainCategory] = useState("");
    const [category, setCategory] = useState("");
    const [area, setArea] = useState("");
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState("");
    const [search, setSearch] = useState("");
    const url = UrlBuilder({ startDate, endDate, category, area, page, search, mainCategory });
   
    const setFilter = {
        setStartDate:   (v) => { setStartDate(v);   setPage(1); },
        setEndDate:     (v) => { setEndDate(v);     setPage(1); },
        setCategory:    (v) => { setCategory(v);    setPage(1); },
        setArea:        (v) => { setArea(v);        setPage(1); },
        setSearch:      (v) => { setSearch(v);      setPage(1) },
        setMainCategory:(v) => { setMainCategory(v); setPage(1); },
    };
    

    useEffect(() => {
        fetchData(url, data => { setEvents(data.content); if (data.totalPages) setTotalPages(data.totalPages); }, "GET").catch(() => { });
    }, [url]);

    return ( 
        <>
            <SecondarySetup box1={<SearchAndFilter urlBuilder={setFilter} />} box2={<FilteredEvents listOfEvents={events} page={page} setPage={setPage} totalPages={totalPages}/>} />
        </>
     );
};

export default SetupFindEvents;