import styles from "./main-category-picker.module.css";
import ShowSelected from "../show-selected/show-selected";
import { mainCategories } from "../../util/data/mainCategories";
import MainCategories from "../main-category/main-categories";

function MainCategoryPicker({mainCategory, setMainCategory, urlBuilder}) {

  function handleClick(value) {
    const chosen = mainCategory === value ? null : value; 
        setMainCategory(chosen);
        urlBuilder.setMainCategory(chosen);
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
            <MainCategories mainCategories={mainCategories} handleClick={handleClick} mainCategory={mainCategory}/>            
        </fieldset>
            </details>
        </section>
    );
}

export default MainCategoryPicker;