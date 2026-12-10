import styles from "./main-category-picker.module.css";
import ShowSelected from "../show-selected/show-selected";

const CATEGORIES = [
    { value: "MUSIC", label: "Music",
      icon: "M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" },
    { value: "NIGHTLIFE", label: "Nightlife",
      icon: "M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" },
    { value: "ARTS_THEATRE", label: "Arts & Theatre",
      icon: "M4 4h16v6a8 8 0 0 1-16 0zM9 9h.01M15 9h.01M9 13s1 1.5 3 1.5 3-1.5 3-1.5" },
    { value: "COMEDY", label: "Comedy",
      icon: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" },
    { value: "SPORTS", label: "Sports",
      icon: "M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4" },
    { value: "FILM", label: "Film",
      icon: "M3 5h18v14H3zM7 5v14M17 5v14M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4" },
    { value: "FAMILY", label: "Family",
      icon: "M9 7a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM3 21v-3a5 5 0 0 1 10 0v3M15 21v-2a3 3 0 0 1 6 0v2" },
    { value: "FESTIVALS_FOOD", label: "Festivals & Food",
      icon: "M7 3v8a2 2 0 0 0 2 2v8M11 3v8M3 3v8a2 2 0 0 0 2 2M17 3c-2 2-2 7 0 9v9" },
    { value: "WORKSHOPS_TALKS", label: "Workshops & Talks",
      icon: "M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zM19 11a7 7 0 0 1-14 0M12 18v3M8 21h8" },
    { value: "OTHER", label: "Other",
      icon: "M5 12a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0zM10.5 12a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0zM16 12a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0z" },
];

function MainCategoryPicker({mainCategory, setMainCategory, urlBuilder}) {

    function handleClick(value) {
        setMainCategory(mainCategory === value ? null : value);
        urlBuilder.setMainCategory(mainCategory === value ? null : value);
    }
    
    const category = CATEGORIES.find((c) => c.value === mainCategory)?.label;


    return (
        <section className={styles.filterSection}>
            <details className={styles.filterDetails} open>
                <summary className={styles.filterHeader}>
                    <span>Category</span>
                    <ShowSelected text={category}/>
                </summary>

                <fieldset className={styles.categoryGrid}>
            <legend className={styles.visuallyHidden}>Categories</legend>

            {CATEGORIES.map((category) => (
                <label key={category.value} className={styles.category}>
                    <input
                        type="radio"
                        name="category"
                        value={category.value}
                        checked={mainCategory === category.value}
                        onClick={() => handleClick(category.value)}
                        onChange={() => {}}
                    />
                    <span className={styles.tile}>
                        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"
                             stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                            <path d={category.icon} />
                        </svg>
                        <span>{category.label}</span>
                    </span>
                </label>
            ))}
        </fieldset>
            </details>
        </section>
    );
}

export default MainCategoryPicker;