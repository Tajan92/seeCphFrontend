import styles from "./main-categories.module.css";

function MainCategories({mainCategories, handleClick, mainCategory}) {
    
    return (
        mainCategories.map((category) => (
            <label key={category.value} className={styles.category}>
                <input
                    type="radio"
                    name="category"
                    value={category.value}
                    checked={mainCategory === category.value}
                    onClick={() => handleClick(category.value)}
                    onChange={() => { }}
                />
                <span className={styles.tile}>
                    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d={category.icon} />
                    </svg>
                    <span>{category.label}</span>
                </span>
            </label>
        )));
}

export default MainCategories;