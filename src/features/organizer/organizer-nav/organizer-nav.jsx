import NavButton from "../../../components/nav-button/nav-button";
import { useState } from "react";
import { UserPages } from "../../../util/data/userPages";

function OrganizerNav({ setPage }) {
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
        </>
     );
}

export default OrganizerNav;