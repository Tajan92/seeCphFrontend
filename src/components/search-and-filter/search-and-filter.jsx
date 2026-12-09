import styles from "./search-and-filter.module.css"
import SearchInput from "../search-input/search-input";
import DatePickerSmall from "../date-picker-small/date-picker-small";
import MainCategoryPicker from "../main-category-picker/main-category-picker";

function SearchAndFilter() {
    return ( 
        <div className={styles.box}>
            <SearchInput />
            <DatePickerSmall />
            <MainCategoryPicker/>
        </div>);
}

export default SearchAndFilter;