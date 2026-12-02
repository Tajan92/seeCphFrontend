import styles from "./secondary-setup.module.css"

function SecondarySetup({ box1, box2 }) {
    return ( 
        <>
            <div className={styles.gridbox}>
                <div className={styles.box1}>
                    {box1}
                </div>
                <div className={styles.box2}>
                    {box2}
                </div>
            </div>
        </>
     );
}

export default SecondarySetup;