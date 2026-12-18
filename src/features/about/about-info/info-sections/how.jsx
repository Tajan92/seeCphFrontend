import styles from "./info-sections.module.css"
import { Link } from "react-router";

function How() {
    return ( 
        <>
            <section id="how" className={styles.howbox}>
           <h2>How it works</h2>

            <p>
                seeCph is a hub for discovering events in Copenhagen. We don't
                sell tickets ourselves. Instead, we collect events from all
                over the city in one place, and when you find something you
                like, we send you straight to the organizer or ticket site
                where you can read more and book.
            </p>

            <h3>Where the events come from</h3>
            <p>
                Events reach seeCph in a few different ways:
            </p>
            <ul>
                <li><strong>Event APIs</strong>: we pull events directly from venues and ticket platforms that share their data.</li>
                <li><strong>Web scraping</strong>: we collect public event listings from websites around the city.</li>
                <li><strong>Organizers</strong>: anyone hosting an event can create a free account and add it themselves.</li>
                <li><strong>Our team</strong>: we add events manually when we come across something worth sharing.</li>
            </ul>

            <h3>Short descriptions written by AI</h3>
            <p>
                Some events arrive without a description, and for some
                websites we're not allowed to copy the original text. In those
                cases we use AI to write a short summary based on the event's
                basic details, like its title, venue and category. Always
                check the organizer's page for the full and official
                information.
            </p>

            <h3>Finding your next event</h3>
            <p>
                You can narrow things down in several ways, and combine them:
            </p>
            <ul>
                <li><strong>Date</strong>: pick the day you're free.</li>
                <li><strong>Category</strong>: concerts, comedy, theatre, food and more.</li>
                <li><strong>Area</strong>: stay close to home or explore a new part of town.</li>
                <li><strong>Search</strong>: type an artist, venue or anything else you're looking for.</li>
            </ul>

            <h3>Quick links</h3>
            <p>
                In a hurry? Use our shortcuts. <strong>Last call</strong> shows
                events happening very soon, and the category links take you
                straight to everything in one genre.
            </p>

            <p>
                    Ready to look around? <Link className={styles.link} to="/find-events">Find events</Link>
            </p>
            
            </section>
        </>
     );
}

export default How;