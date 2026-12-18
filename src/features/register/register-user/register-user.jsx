import RegisterSetup from "../register-setup/register-setup";
import styles from "../register-styles.module.css";
import { fetchData } from "../../../util/api/fetch";
import SubmitSuccess from "../../event-form/event-info/submit-success/submit-success";
import { useState } from "react";

function RegisterUser() {
    const [submitSuccess, setSubmitSuccess] = useState("");

    function createUser(data) {
        return fetchData("/users/attendee", () => {}, "POST", data)
    }

    return ( 
        <div className={styles.box}>
            <RegisterSetup submitText={"Register User"} onSubmit={createUser} setSubmitSuccess={setSubmitSuccess} />
            <SubmitSuccess submitSuccess={submitSuccess} />
        </div>
     );
}

export default RegisterUser;