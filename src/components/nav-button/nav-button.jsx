import styles from "./nav-button.module.css"

function NavButton({ innertext, link }) {
    return (
        <>
                <a href={link} className={styles.navbuttons}>{innertext}</a>

         </>
    );
}

export default NavButton;