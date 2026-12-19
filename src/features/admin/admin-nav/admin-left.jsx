import NavButton from "../../../components/nav-button/nav-button.jsx";
import { useState } from "react";
import { AdminPages } from "../../../util/data/adminPages.js";

function AdminLeft({setPage}) {
    const [selected, setSelected] = useState(AdminPages.CREATE_EVENT);
    const purple = "var(--color-purple)";
    const muted = "var(--color-muted)";

    function pageShifter(page) {
        setSelected(page);
        setPage(page)
    }
    
    const color = (name) => selected === name ? purple : muted;
    return ( 
        <>
            <NavButton innertext={AdminPages.CREATE_EVENT} click={() => pageShifter(AdminPages.CREATE_EVENT)} fontColor={color(AdminPages.CREATE_EVENT)} />
            <NavButton innertext={AdminPages.EVENT_CONTROL} click={() => pageShifter(AdminPages.EVENT_CONTROL)} fontColor={color(AdminPages.EVENT_CONTROL)} />
            <NavButton innertext={AdminPages.CREATE_ADVERT} click={() => pageShifter(AdminPages.CREATE_ADVERT)} fontColor={color(AdminPages.CREATE_ADVERT)} />
            <NavButton innertext={AdminPages.ADDVERT_CONTROL} click={() => pageShifter(AdminPages.ADDVERT_CONTROL)} fontColor={color(AdminPages.ADDVERT_CONTROL)} />
            <NavButton innertext={AdminPages.ORGANIZER_CONTROL} click={() => pageShifter(AdminPages.ORGANIZER_CONTROL)} fontColor={color(AdminPages.ORGANIZER_CONTROL)} />
            <NavButton innertext={AdminPages.USER_CONTROL} click={() => pageShifter(AdminPages.USER_CONTROL)} fontColor={color(AdminPages.USER_CONTROL)} />
        </>
     );
}

export default AdminLeft;