import styles from "./nav-button.module.css"

function NavButton({ innertext, link, click, fontColor }) {
    


    return (
        <>
            <a style={{color: fontColor}} href={link} className={styles.navbuttons} onClick={click}>{innertext} </a>

         </>
    );
}

export default NavButton;