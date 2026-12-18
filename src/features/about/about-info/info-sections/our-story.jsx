import styles from "./info-sections.module.css"
import img from "../../../../assets/kbh-kort-night.webp"

function OurStory() {
    return ( 
        <>
            
            <section id="our-story">
            <h2>Our story</h2>

            <p>
                Copenhagen is full of things to do. Concerts, comedy nights,
                theatre, markets, club nights and pop-ups happen all over the
                city every week. The problem is finding them. Events are spread
                across venue websites, social media, ticket sites and posters
                on lamp posts, and the good ones are easy to miss.
            </p>
            
            <p><img className={styles.ourstoryimg} src={img} alt="Event" loading="lazy"/>
                We felt that ourselves. Too often we heard about a great event
                the day after it happened. So we asked a simple question: what
                if there was one place to see what's going on in Copenhagen?
            </p>

            <p>
                That's how seeCph started. We gather events from around the
                city in one place, so you can search by what you're in the mood
                for, when you're free and which part of town you want to be in.
                Organizers can list their events for free, so even small
                venues and new ideas get seen.
            </p>

            <h3>Built as a school project</h3>

            <p>
                seeCph is a student project. Build from the ground up: a backend API that stores events, users and
                logins, and this website, which uses that API to show you what's
                happening. It's been a chance to learn how a real web app fits
                together, from the database all the way to the buttons you
                click.
            </p>

            <p>
                It's still a work in progress, and we're improving it as we go.
                If you spot a bug or have an idea, we'd love to hear from you.
            </p>
            </section>
        </>
     );
}

export default OurStory;
