import styles from "./submit-success.module.css";

function SubmitSuccess({ submitSuccess }) {
    return ( 
        <div className={styles.successBox}>
            {submitSuccess?.status === "success" ? <p className={styles.success}>{submitSuccess.message}</p> : ""}
            {submitSuccess?.status === "failure" ? <p className={styles.failure}>{submitSuccess.message}</p> : ""}
        </div>
     );
}

export default SubmitSuccess;