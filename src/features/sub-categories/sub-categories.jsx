import { fetchData } from "../../util/fetch";
import { useEffect, useState } from "react";
import styles from "./sub-categories.module.css";

function SubCategories({ setSelectedSubCategory, selectedSubCategory, mainCategory }) {

    const [activeCategories, setActiveCategories] = useState([]);

    useEffect(() => {
        if (!mainCategory) {
            setSelectedSubCategory(null);
            return;
        };
        fetchData(`/events/main-categories/${mainCategory}/categories?all=true`, (data) => setActiveCategories(data), "GET");
    }, [mainCategory, setSelectedSubCategory]);

    return ( 
        <select className={styles.selectBox} value={selectedSubCategory ?? ""} onChange={(e) => setSelectedSubCategory(e.target.value || null)} disabled={!mainCategory}>
            <option value="">
                {mainCategory ? "Choose subcategory" : "Choose a main category first"}
            </option>
            {activeCategories.map((data) => (
                <option key={data} value={data}>{data}</option>
            ))}
        </select>
     );
}

export default SubCategories;