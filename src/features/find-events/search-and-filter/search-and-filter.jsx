import styles from "./search-and-filter.module.css"
import SearchInput from "../../../components/search-input/search-input.jsx";
import DatePickerSmall from "../date-picker-small/date-picker-small.jsx";
import MainCategoryPicker from "../../categories/main-category-picker/main-category-picker.jsx";
import ListPicker from "../../../components/list-picker/list-picker.jsx";
import { useEffect, useState } from "react";
import { fetchData } from "../../../util/api/fetch.js";

function SearchAndFilter({ urlBuilder }) {
    const [activeAreas, setActiveAreas] = useState([]);
    const [activeCategories, setActiveCategories] = useState([]);
    const [mainCategory, setMainCategory] = useState("");
    const [selectedSubcategory, setSelectedSubCategory] = useState("");
    const [selectedArea, setSelectedArea] = useState("");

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
            <SearchInput urlBuilder={urlBuilder} />
            <DatePickerSmall urlBuilder={urlBuilder} />
            <MainCategoryPicker urlBuilder={urlBuilder} mainCategory={mainCategory} setMainCategory={changeMainCategory} />
            {mainCategory?.length ? <ListPicker list={activeCategories} setSelected={(value) => {setSelectedSubCategory(value); urlBuilder.setCategory(value);}} selected={selectedSubcategory} title={"Sub Category"}/> : <></>}
            <ListPicker list={activeAreas} setSelected={(value) => {setSelectedArea(value); urlBuilder.setArea(value);}} selected={selectedArea} title={"Area"} />
        </div>);
}

export default SearchAndFilter;