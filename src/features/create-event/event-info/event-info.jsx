import styles from "./event-info.module.css"
import EventInput from "../../../components/event-input/event-input";
import AutoCheckoutAddress from "../../adress-input/autoCheckoutAddress";
import MainCategories from "../../../components/main-category/main-categories";
import { mainCategories } from "../../../util/data/mainCategories";
import { useState } from "react";
import SubCategories from "../../sub-categories/sub-categories";
import TrueFalsePill from "./true-false-pill/true-false-pill";
import SubmitBtn from "./submit-btn/submit-btn";
import SubmitSuccess from "./submitSuccess/submit-success";
import { fetchData } from "../../../util/fetch";
import facade from "../../../apiFacade";

function EventInfo() {
    const [submitSuccess, setSubmitSuccess] = useState("");
    const [mainCategory, setMainCategory] = useState(null);
    const [address, setAddress] = useState(null);
    const [postalCode, setPostalCode] = useState(null);
    const [city, setCity] = useState(null);
    const [category, setCategory] = useState(null);
    const [free, setFree] = useState(false);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [startTime, setStartTime] = useState("");
    const [startDate, setStartDate] = useState("");
    const [url, setUrl] = useState("");
    const [primaryImageUrl, setPrimaryImageUrl] = useState("");
    const [formkey, setFormKey] = useState(0);

    function handleCategoryClick(value) {
        setMainCategory(mainCategory === value ? null : value);
    }

    function createEvent(e) {
        e.preventDefault();

        const jsonEvent = {
            title,
            description,
            free,
            city,
            postalCode,
            address,
            startTime,
            startDate,
            url,
            primaryImageUrl,
            useDefaultImage: false,
            category,
        };

        console.log(jsonEvent);

        function approved() {
            setSubmitSuccess({ status: "success", message: "Event was successfully created" })
            setFormKey((k) => k + 1);
            setMainCategory(null);
            setAddress(null);
            setCategory(null);
            setFree(false);
            setTitle("");
            setDescription("");
            setStartTime("");
            setStartDate("");
            setUrl("");
            setPrimaryImageUrl("");
        }
        
        fetchData(
            "/events",
            approved,
            "POST",
            jsonEvent,
            facade.getToken()
            ).catch((err) => setSubmitSuccess({
                status: "failure",
                message: err.error ?? err.message ?? "Something went wrong",
            })
        );
    }

    return ( 
        <form id="create-event" onSubmit={createEvent} >
            <section className={styles.card}>
                <h2 className={styles.cardTitle}>Event info</h2>
                <EventInput value={title} setValue={setTitle} title="Event title" type="text" name="title" className={styles.input} placeholder="e.g. Copenhagen Hidden in Plain Sight Bike Tour"/> 
                <label className={styles.label}>
                    Description
                    <textarea onChange={(e) => setDescription(e.target.value)} value={description} className={`${styles.input} ${styles.textarea}`} name="description" placeholder="What can guests expect?"></textarea>
                </label>
                <EventInput value={primaryImageUrl} setValue={setPrimaryImageUrl} title="Image link" type="url" name="imageUrl" className={styles.input} placeholder="https://example.com/image.jpg" hint="Paste a link to a JPG or PNG, ideally at least 1200 × 675 px"/>
            </section>

            <section className={styles.card}>
                <h2 className={styles.cardTitle}>Date and time</h2>
                <div className={styles.grid}>
                    <EventInput value={startDate} setValue={setStartDate} title="Date" type="date" name="date" className={styles.input}/>                   
                    <EventInput value={startTime} setValue={setStartTime} title="Start time" type="time" name="time" className={styles.input} />
                </div>
            </section>

            <section className={styles.card}>
                <h2 className={styles.cardTitle}>Location</h2>
                <div className={styles.grid}>
                    <label className={styles.label}>
                        <AutoCheckoutAddress key={formkey} address={address} setAddress={setAddress} zip={postalCode} setZip={setPostalCode} city={city} setCity={setCity} />
                    </label>
                </div>
            </section>

            <section className={styles.card}>
                <h2 className={styles.cardTitle}>Category</h2>
                <div className={styles.categoryGrid}>
                    <MainCategories mainCategories={mainCategories} handleClick={handleCategoryClick} mainCategory={mainCategory} />
                </div>
                <SubCategories setSelectedSubCategory={setCategory} selectedSubCategory={category} mainCategory={mainCategory} />
            </section>

            <section className={styles.card}>
                <h2 className={styles.cardTitle}>Event link</h2>
                <EventInput value={url} setValue={setUrl} placeholder="https://example.com/event/5" title="Link" type="url" name="link" className={styles.input} />
                <TrueFalsePill free={free} setFree={setFree} />
            </section>

            <SubmitBtn />
            <SubmitSuccess submitSuccess={submitSuccess}/>
        </form>
     );
}

export default EventInfo;