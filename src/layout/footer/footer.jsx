import styles from "./footer.module.css"
import Logo from "../../components/logo/logo.jsx";
import { Link } from "react-router";

function Footer() {
    return (  
        <footer>
            <div className={styles.footerbox}>
                <div className={styles.box1}>
                    <div className={styles.logo}><Logo /></div>
                    <h4>All of Copenhagen's events in one place</h4>
                </div>
                <div className={styles.box2}>
                    <h4>Explore</h4>
                    <Link to="/find-events" className={styles.link}>Find events</Link>
                    <Link to="/last-call" className={styles.link}>Last call</Link>
                </div>
                <div className={styles.box3}>
                    <h4>For organizers</h4>
                    <Link to="/about#organizers" className={styles.link}>Who can be an organizer?</Link>
                    <Link to="/register" className={styles.link}>Register your organization</Link>
                </div>                
                <div className={styles.box4}>
                    <h4>About</h4>
                    <Link to="/about#our-story" className={styles.link}>Our story</Link>
                    <Link to="/about#how" className={styles.link}>How it works?</Link>
                    <Link to="/about#organizers" className={styles.link}>Organizer</Link>
                    <Link to="/about#faq" className={styles.link}>FAQ</Link>
                    <Link to="/about#contact" className={styles.link}>Contact</Link>
                </div>              
            </div>
            <div className={styles.footerunderbox}>
                <h5>@ 2026 seeCph - A student project</h5>
            </div>
        </footer>
    );
}

export default Footer;