import { useState } from "react";
import NavButton from "../../../components/nav-button/nav-button";
import { UserPages } from "../../../util/data/userPages";

function UserNav({setPage}) {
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
            <NavButton innertext={UserPages.USER_MY_PAGE} click={() => pageShifter(UserPages.USER_MY_PAGE)} fontColor={color(UserPages.USER_MY_PAGE)} />
        </>
     );
}

export default UserNav;