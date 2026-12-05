import NavButton from "../../../components/nav-button/nav-button";
import '../../../App.css'
import { useState, useEffect } from "react";

function LastCallLeft({ setUrl }) {
    const [selected, setSelected] = useState("today");

    const purple = "var(--color-purple)";
    const muted = "var(--color-muted)";

    const today = new Date();

    function thisWeekend() {
        const day = today.getDay();                     
        if (day === 0) return url(today, today);   
        if (day === 6) return url(today, addDays(today, 1));
        const saturday = addDays(today, 6 - day);
        return [saturday, addDays(saturday, 1)];
    }

    function toggleOnOff(period, startDate, endDate) {
        setSelected(period);
        setUrl(url(startDate, endDate));
    }
    const color = (name) => selected === name ? purple : muted;

    useEffect(() => {
        setUrl(url(today, today));
    }, []);

    return ( 
        <>
            <nav className="secondaryNav" aria-label="Last call filters">
                <NavButton innertext="Today"        fontColor={color("today")}    click={() => toggleOnOff("today", today, today)} />
                <NavButton innertext="Tomorrow"     fontColor={color("tomorrow")} click={() => toggleOnOff("tomorrow", addDays(today, 1), addDays(today, 1))} />
                <NavButton innertext="This weekend" fontColor={color("weekend")}  click={() => toggleOnOff("weekend", ...thisWeekend())} />
                <NavButton innertext="Next 7 days"  fontColor={color("week")}     click={() => toggleOnOff("week", today, addDays(today, 6))} />
            </nav>
        </>
     );
}

function toDate(d) {
    return d.toLocaleDateString("sv-SE");
}

function addDays(d, days) {
    const copy = new Date(d);
    copy.setDate(copy.getDate() + days);
    return copy;
}

function url(start, end) {
    return `/events?startDate=${toDate(start)}&endDate=${toDate(end)}`;
}

export default LastCallLeft;