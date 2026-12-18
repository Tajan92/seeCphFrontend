import { useState } from "react";
import EventInput from "../../../components/event-input/event-input";
import SubmitBtn from "../../event-form/event-info/submit-btn/submit-btn";
import styles from "../../event-form/event-info/event-info.module.css";

function RegisterSetup({ submitText, onSubmit, user, setSubmitSuccess, includeOrganizerName, data }) {
    
    const [organizerName, setOrganizerName] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [passwordCheck, setPasswordCheck] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        
        const input = {
            name, email, phone, password, passwordCheck
        }

        const data = includeOrganizerName ? { organizerName, input: input } : input;

        if (password !== passwordCheck) {
            setSubmitSuccess({ status: "failure", message: "Password must match" });
            return;
        }

        onSubmit(data)
            .then(() => {
                includeOrganizerName ? setSubmitSuccess({ status: "success", message: `Thanks! We've received the application for ${organizerName} and will review it as soon as possible.` }) : setSubmitSuccess({ status: "success", message: `Welcome to the page! ${name}` });
                if (!user) resetForm();  
            })
            .catch((err) => {
                setSubmitSuccess({
                    status: "failure",
                    message: err.error ?? err.message ?? "Something went wrong",
                });
            });
    }

    function resetForm() {
        setOrganizerName("");
        setName("");
        setEmail("");
        setPhone("");
        setPassword("");
        setPasswordCheck("");
    }

    return ( 
        <>
            <form onSubmit={handleSubmit}>
                <section className={styles.card}>
                    <h2 className={styles.cardTitle}>{submitText}</h2>
                    <div>
                        {includeOrganizerName ? 
                            <EventInput value={organizerName} setValue={setOrganizerName} title="Organization" type="text" name="organizerName" className={styles.input} />   
                            :
                            <></>
                        }
                        <EventInput value={name} setValue={setName} title="Name" type="text" name="name" className={styles.input} />
                        <EventInput value={email} setValue={setEmail} title="Email" type="email" name="email" className={styles.input} />
                        <EventInput value={phone} setValue={setPhone} title="Phone number" type="tel" name="phoneNumber" className={styles.input} />
                        <EventInput value={password} setValue={setPassword} title="Password" type="password" name="password" className={styles.input} />
                        <EventInput value={passwordCheck} setValue={setPasswordCheck} title="Confirm password" type="password" name="passwordCheck" className={styles.input} />   
                    </div>
                </section>
                <SubmitBtn submitText={submitText} />
        </form>
        </>
     );
}

export default RegisterSetup;