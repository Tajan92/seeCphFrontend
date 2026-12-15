import styles from "./main-category-picker.module.css";
import ShowSelected from "../show-selected/show-selected";
import { mainCategories } from "../../util/data/mainCategories";
import MainCategories from "../main-category/main-categories";

function MainCategoryPicker({mainCategory, setMainCategory, urlBuilder}) {

    function handleClick(value) {
        setMainCategory(mainCategory === value ? null : value);
        urlBuilder.setMainCategory(mainCategory === value ? null : value);
    }
    
    const category = mainCategories.find((c) => c.value === mainCategory)?.label;


    return (
        <section className={styles.filterSection}>
            <details className={styles.filterDetails} open>
                <summary className={styles.filterHeader}>
                    <span>Category</span>
                    <ShowSelected text={category}/>
                </summary>

                <fieldset className={styles.categoryGrid}>
            <legend className={styles.visuallyHidden}>Categories</legend>
            <MainCategories mainCategories={mainCategories} handleClick={handleClick} mainCategory={mainCategories}/>            
        </fieldset>
            </details>
        </section>
    );
}

export default MainCategoryPicker;