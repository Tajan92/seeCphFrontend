import { useState } from "react";
import NavButton from "../../../components/nav-button/nav-button";
import { RegisterPages } from "../../../util/data/registerPages";

function RegisterNav({ setPage }) {
    const [selected, setSelected] = useState(RegisterPages.REGISTER_USER);
    const purple = "var(--color-purple)";
    const muted = "var(--color-muted)";

    function pageShifter(page) {
        setSelected(page);
        setPage(page)
    }
    const color = (name) => selected === name ? purple : muted;

    return ( 
        <>
            <NavButton innertext={RegisterPages.REGISTER_USER} click={() => pageShifter(RegisterPages.REGISTER_USER)} fontColor={color(RegisterPages.REGISTER_USER)} />
            <NavButton innertext={RegisterPages.REGISTER_ORGANIZER} click={() => pageShifter(RegisterPages.REGISTER_ORGANIZER)} fontColor={color(RegisterPages.REGISTER_ORGANIZER)} />            
        </>
     );
}

export default RegisterNav;