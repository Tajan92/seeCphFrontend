import NavButton from "../../../components/nav-button/nav-button.jsx";
import { useState } from "react";
import { UserPages } from "../../../util/data/userPages.js";

function AdminNav({setPage}) {
    const [selected, setSelected] = useState(UserPages.CREATE_EVENT);
    const purple = "var(--color-purple)";
    const muted = "var(--color-muted)";

    function pageShifter(page) {
        setSelected(page);
        setPage(page)
    }
    
    const color = (name) => selected === name ? purple : muted;
    return ( 
        <>
            <NavButton innertext={UserPages.CREATE_EVENT} click={() => pageShifter(UserPages.CREATE_EVENT)} fontColor={color(UserPages.CREATE_EVENT)} />
            <NavButton innertext={UserPages.EVENT_CONTROL} click={() => pageShifter(UserPages.EVENT_CONTROL)} fontColor={color(UserPages.EVENT_CONTROL)} />
            <NavButton innertext={UserPages.CREATE_ADVERT} click={() => pageShifter(UserPages.CREATE_ADVERT)} fontColor={color(UserPages.CREATE_ADVERT)} />
            <NavButton innertext={UserPages.ADVERT_CONTROL} click={() => pageShifter(UserPages.ADVERT_CONTROL)} fontColor={color(UserPages.ADVERT_CONTROL)} />
            <NavButton innertext={UserPages.ORGANIZER_CONTROL} click={() => pageShifter(UserPages.ORGANIZER_CONTROL)} fontColor={color(UserPages.ORGANIZER_CONTROL)} />
            <NavButton innertext={UserPages.USER_CONTROL} click={() => pageShifter(UserPages.USER_CONTROL)} fontColor={color(UserPages.USER_CONTROL)} />
        </>
     );
}

export default AdminNav;