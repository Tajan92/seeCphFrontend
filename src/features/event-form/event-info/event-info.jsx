import styles from "./event-info.module.css";
import EventInput from "../../../components/event-input/event-input.jsx";
import AutoCheckoutAddress from "../address-input/auto-checkout-address.jsx";
import MainCategories from "../../categories/main-category/main-categories.jsx";
import { mainCategories } from "../../../util/data/mainCategories.js";
import { useState } from "react";
import SubCategories from "../../categories/sub-categories/sub-categories.jsx";
import TrueFalsePill from "./true-false-pill/true-false-pill.jsx";
import SubmitBtn from "./submit-btn/submit-btn.jsx";
import SubmitSuccess from "./submit-success/submit-success.jsx";

function EventInfo({ submitText, onSubmit, event }) {
    const e = event ?? {};

    const [submitSuccess, setSubmitSuccess] = useState("");
    const [mainCategory, setMainCategory] = useState(e.mainCategory ?? null);
    const [category, setCategory] = useState(e.category ?? null);
    const [address, setAddress] = useState(e.address ?? "");
    const [postalCode, setPostalCode] = useState(e.postalCode ?? "");
    const [city, setCity] = useState(e.city ?? "");
    const [free, setFree] = useState(e.free ?? false);
    const [title, setTitle] = useState(e.title ?? "");
    const [description, setDescription] = useState(e.description ?? "");
    const [startTime, setStartTime] = useState(e.startTime ?? "");
    const [startDate, setStartDate] = useState(e.startDate ?? "");
    const [url, setUrl] = useState(e.url ?? "");
    const [primaryImageUrl, setPrimaryImageUrl] = useState(e.primaryImageUrl ?? "");
    const [formKey, setFormKey] = useState(0);

    function handleSubmit(evt) {
        evt.preventDefault();

        const eventData = {
            title, description, free, city, postalCode, address,
            startTime, startDate, url, primaryImageUrl,
            useDefaultImage: false, category,
        };

        onSubmit(eventData)
            .then(() => {
                setSubmitSuccess({ status: "success", message: "Event was saved" });
                if (!event) resetForm();  
            })
            .catch((err) => {
                setSubmitSuccess({
                    status: "failure",
                    message: err.error ?? err.message ?? "Something went wrong",
                });
            });
    }

    function resetForm() {
        setFormKey((k) => k + 1); 
        setMainCategory(null);
        setCategory(null);
        setAddress("");
        setPostalCode("");
        setCity("");
        setFree(false);
        setTitle("");
        setDescription("");
        setStartTime("");
        setStartDate("");
        setUrl("");
        setPrimaryImageUrl("");
    }

    function handleCategoryClick(value) {
        setMainCategory(mainCategory === value ? null : value);
        setCategory(null);
    }

    return (
        <form onSubmit={handleSubmit}>
            <section className={styles.card}>
                <h2 className={styles.cardTitle}>Event info</h2>
                <EventInput value={title} setValue={setTitle} title="Event title" type="text" name="title" className={styles.input} placeholder="e.g. Copenhagen Hidden in Plain Sight Bike Tour" />
                <label className={styles.label}>
                    Description
                    <textarea onChange={(evt) => setDescription(evt.target.value)} value={description} className={`${styles.input} ${styles.textarea}`} name="description" placeholder="What can guests expect?"></textarea>
                </label>
                <EventInput value={primaryImageUrl} setValue={setPrimaryImageUrl} title="Image link" type="url" name="imageUrl" className={styles.input} placeholder="https://example.com/image.jpg" hint="Paste a link to a JPG or PNG, ideally at least 1200 × 675 px" />
            </section>

            <section className={styles.card}>
                <h2 className={styles.cardTitle}>Date and time</h2>
                <div className={styles.grid}>
                    <EventInput value={startDate} setValue={setStartDate} title="Date" type="date" name="date" className={styles.input} />
                    <EventInput value={startTime} setValue={setStartTime} title="Start time" type="time" name="time" className={styles.input} />
                </div>
            </section>

            <section className={styles.card}>
                <h2 className={styles.cardTitle}>Location</h2>
                <div className={styles.grid}>
                    <label className={styles.label}>
                        <AutoCheckoutAddress key={formKey} address={address} setAddress={setAddress} zip={postalCode} setZip={setPostalCode} city={city} setCity={setCity} />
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

            <SubmitBtn submitText={submitText} />
            <SubmitSuccess submitSuccess={submitSuccess} />
        </form>
    );
}

export default EventInfo;