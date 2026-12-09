import styles from "./search-and-filter.module.css"
import SearchInput from "../search-input/search-input";
import DatePickerSmall from "../date-picker-small/date-picker-small";
import MainCategoryPicker from "../main-category-picker/main-category-picker";
import AreaPicker from "../area-picker/area-picker";
import { useEffect, useState } from "react";
import { fetchData } from "../../util/fetch";

function SearchAndFilter() {
    const [activeAreas, setActiveAreas] = useState([]);

    useEffect(() => {
        fetchData("/events/areas", (data) => setActiveAreas(data), "GET");
    }, []);

    return ( 
        <div className={styles.box}>
            <SearchInput />
            <DatePickerSmall />
            <MainCategoryPicker />
            <AreaPicker areas={activeAreas} />
        </div>);
}

export default SearchAndFilter;