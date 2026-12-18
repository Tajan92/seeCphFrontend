import { Link } from "react-router";
import styles from "./info-sections.module.css"

function Contact() {
    return (
        <section id="contact">
            <h2>Contact</h2>

            <p>
                Our contact details aren't ready yet, but they're on the way.
                In the meantime, one of these might help:
            </p>

            <ul>
                <li>
                    <strong>Have a question?</strong> Many common questions
                    are answered in our <Link className={styles.link} to="/about/faq">FAQ</Link>.
                </li>
                <li>
                    <strong>Question about a specific event?</strong> Contact
                    the organizer through the event's own page. They know the
                    details about tickets, times and changes.
                </li>
                <li>
                    <strong>Want to list your events?</strong> Read how it
                    works for <Link className={styles.link} to="/about/organizers">organizers</Link>.
                </li>
            </ul>
        </section>
    );
}

export default Contact;