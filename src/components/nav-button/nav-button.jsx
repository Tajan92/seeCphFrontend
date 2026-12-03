import styles from "./nav-button.module.css"

function NavButton({ innertext, link, click}) {
    return (
        <>
            <a href={link} className={styles.navbuttons} onClick={click}>{innertext} </a>

         </>
    );
}

export default NavButton;