import styles from "./search-and-filter.module.css"
import SearchInput from "../search-input/search-input";
import DatePickerSmall from "../date-picker-small/date-picker-small";
import MainCategoryPicker from "../main-category-picker/main-category-picker";
import ListPicker from "../list-picker/list-picker";
import { useEffect, useState } from "react";
import { fetchData } from "../../util/fetch";

function SearchAndFilter({ urlBuilder }) {
    const [activeAreas, setActiveAreas] = useState([]);
    const [activeCategories, setActiveCategories] = useState([]);
    const [mainCategory, setMainCategory] = useState("");
    const [selectedSubcategory, setSelectedSubCategory] = useState("");
    const [selectedArea, setSelectedArea] = useState("");
    const [searchInput, setSearchInput] = useState("");

    useEffect(() => {
        fetchData("/events/areas", (data) => setActiveAreas(data), "GET");
    }, []);

    useEffect(() => {
        if (!mainCategory) {
            () => setActiveCategories([]);
            return;
        }
        fetchData(`/events/main-categories/${mainCategory}/categories`, (data) => setActiveCategories(data), "GET");
    }, [mainCategory]);

    function changeMainCategory(value) {
        setMainCategory(value);
        setSelectedSubCategory("");
        urlBuilder.setCategory("");
    }

    return ( 
        <div className={styles.box}>
            <SearchInput urlBuilder={urlBuilder} searchInput={searchInput} setSearchInput={setSearchInput} />
            <DatePickerSmall urlBuilder={urlBuilder} />
            <MainCategoryPicker urlBuilder={urlBuilder} mainCategory={mainCategory} setMainCategory={changeMainCategory} />
            {mainCategory?.length ? <ListPicker list={activeCategories} setSelected={(value) => {setSelectedSubCategory(value); urlBuilder.setCategory(value);}} selected={selectedSubcategory} title={"Sub Category"}/> : <></>}
            <ListPicker list={activeAreas} setSelected={(value) => {setSelectedArea(value); urlBuilder.setArea(value);}} selected={selectedArea} title={"Area"} />
        </div>);
}

export default SearchAndFilter;