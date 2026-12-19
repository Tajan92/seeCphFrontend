import NavButton from "../../../components/nav-button/nav-button";
import { useState } from "react";

function OrganizerNav({ page }) {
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
        </>
     );
}

export default OrganizerNav;{page}