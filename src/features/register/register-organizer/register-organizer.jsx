import RegisterSetup from "../register-setup/register-setup";
import styles from "../register-styles.module.css";
import { useState } from "react";
import SubmitSuccess from "../../event-form/event-info/submit-success/submit-success";
import { fetchData } from "../../../util/api/fetch";

function RegisterOrganizer() {
    const [submitSuccess, setSubmitSuccess] = useState("");

    function createOrganization(data) {
        return fetchData("/users/organizer", () => {}, "POST", data)
    }

    return ( 
        <div className={styles.box}>
            <RegisterSetup submitText={"Register Organization"} onSubmit={createOrganization} setSubmitSuccess={setSubmitSuccess} includeOrganizerName={true} />
            <SubmitSuccess submitSuccess={submitSuccess} />
        </div>
     );
}

export default RegisterOrganizer;