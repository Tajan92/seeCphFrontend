import styles from "./page-shift.module.css";

function PageShift({page, setPage, totalPages}) {
console.log(totalPages)
    const next = () => setPage(page >= totalPages ? 1 : page + 1);
    const previous = () => setPage(page <= 1 ? totalPages : page - 1);

    return ( 
        <div className={styles.shiftBox}>
            <div className={styles.shiftBoxRight}>
                <button onClick={previous} className={styles.skipBtn}>Previous</button>
                <h4 className={styles.page}>Page {page} of {totalPages}</h4>
                <button onClick={next} className={styles.skipBtn}>Next</button>
            </div>
        </div>
     );
}

export default PageShift  ;