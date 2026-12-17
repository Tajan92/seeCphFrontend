import styles from "./submit-btn.module.css";

function SubmitBtn({submitText}) {
    return ( 
        <div className={styles.btnBox}>
            <button className={styles.submitBtn} type="submit" >{submitText}</button>
        </div>
     );
}

export default SubmitBtn;