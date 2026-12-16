import styles from "./submit-btn.module.css";

function SubmitBtn() {
    return ( 
        <div className={styles.btnBox}>
            <button form="create-event" className={styles.submitBtn} type="submit" >Create Event</button>
        </div>
     );
}

export default SubmitBtn;