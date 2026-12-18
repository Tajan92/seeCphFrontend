import styles from "./main-category-picker.module.css";
import ShowSelected from "../../../components/show-selected/show-selected.jsx";
import { mainCategories } from "../../../util/data/mainCategories.js";
import MainCategories from "../main-category/main-categories.jsx";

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