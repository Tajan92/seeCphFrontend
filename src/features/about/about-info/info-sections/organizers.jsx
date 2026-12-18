import styles from "./info-sections.module.css"
import { Link } from "react-router";
import img from "../../../../assets/event-plan.webp"

function Organizers() {
    return ( 
        <>
            <section id="organizers">
                
           <h2>For organizers</h2>
            
            <p>
                Hosting an event in Copenhagen? You can list it on seeCph for
                free. Create an organizer account, and once you're approved you
                can add as many events as you like. People browsing seeCph will
                find them, and we'll send them straight to your own page or
                ticket site.
            </p>

            <h3>How to get started</h3>
            <ol>
                <li>
                    <strong>Register your organization.</strong> Sign up and
                    tell us who you are and what kind of events you host.
                </li>
                <li>
                    <strong>Wait for approval.</strong> Our team reviews every
                    application before the account is activated.
                </li>
                <li>
                    <strong>Add your events.</strong> Once approved, you can
                    publish events whenever you want.
                </li>
            </ol>
                <img className={styles.organizerimg} src={img} alt="Event" loading="lazy"/>
                <h3>Why we approve organizers</h3>

            <p>
                The approval step lets us know who is adding events to seeCph.
                It keeps the listings real, up to date and open to the public,
                so visitors can trust that what they find is actually
                happening.
            </p>

            <h3>Keeping seeCph trustworthy</h3>
            <p>
                Every event has to meet our requirements. Events that don't
                can be removed. Depending on how serious the problem is, we may
                give the organizer a warning, and repeated or serious
                violations can lead to the account being deleted.
            </p>

            <p>
                    Ready to share your events? <Link className={styles.link} to="/register">Register your organization</Link>
            </p>
            
            </section>
        </>
     );
}

export default Organizers;