import styles from "./event-info.module.css"
import EventInput from "../../../components/event-input/event-input";
import AutoCheckoutAddress from "../../adress-input/autoCheckoutAddress";
import MainCategories from "../../../components/main-category/main-categories";
import { mainCategories } from "../../../util/data/mainCategories";
function EventInfo() {

    return ( 
        <>
            <section className={styles.card}>
                <h2 className={styles.cardTitle}>Event info</h2>
                <EventInput title="Event title" type="text" name="title" className={styles.input} placeholder="e.g. Copenhagen Hidden in Plain Sight Bike Tour"/> 
                <label className={styles.label}>
                    Description
                    <textarea className={`${styles.input} ${styles.textarea}`} name="description" placeholder="What can guests expect?"></textarea>
                </label>
                <EventInput title="Image link" type="url" name="imageUrl" className={styles.input} placeholder="https://example.com/image.jpg" hint="Paste a link to a JPG or PNG, ideally at least 1200 × 675 px"/>
            </section>

            <section className={styles.card}>
                <h2 className={styles.cardTitle}>Date and time</h2>
                <div className={styles.grid}>
                    <EventInput title="Date" type="date" name="date" className={styles.input}/>                   
                    <EventInput title="Start time" type="time" name="time" className={styles.input} />
                </div>
            </section>

            <section className={styles.card}>
                <h2 className={styles.cardTitle}>Location</h2>
                <div className={styles.grid}>
                    <label className={styles.label}>
                        <AutoCheckoutAddress/>
                    </label>
                </div>
            </section>

            <section className={styles.card}>
                <h2 className={styles.cardTitle}>Category</h2>
                <div className={styles.categoryGrid}>
                    <MainCategories mainCategories={mainCategories} handleClick={"hej"} mainCategory={"hej"} />
                </div>
            </section>
        </>
     );
}

export default EventInfo;