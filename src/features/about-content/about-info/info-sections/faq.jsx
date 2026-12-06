import styles from "./info-sections.module.css"

function Faq() {

    const faqs = [
    {
        q: "Is seeCph free to use?",
        a: "Yes, browsing events on seeCph is completely free.",
    },
    {
        q: "Can I buy tickets on seeCph?",
        a: "No. We link you to the organizer's or ticket seller's own page, where you can read more and book.",
    },
    {
        q: "Why are some descriptions written by AI?",
        a: "Some events reach us without a description, and some websites don't allow us to copy their text. In those cases AI writes a short summary from the event's basic details. Always check the organizer's page for the official information.",
    },
    // ...add the rest here
];
    return ( 
        <>
            <section id="faq" className={styles.story}>
            <h2>FAQ</h2>
            {faqs.map(item => (
                <details key={item.q} className={styles.faqItem}>
                    <summary>{item.q}</summary>
                    <p>{item.a}</p>
                </details>
            ))}
        </section>
        </>
     );
}

export default Faq;