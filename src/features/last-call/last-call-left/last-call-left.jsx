import NavButton from "../../../components/nav-button/nav-button";
import '../../../App.css'
import { useState } from "react";
import { getToday, getTomorrow, getWeekend, getWeek, toYearMonthDay } from "../../../util/dates";
function LastCallLeft({ setUrl }) {
    const [selected, setSelected] = useState("today");
    const purple = "var(--color-purple)";
    const muted = "var(--color-muted)";

    function toggleOnOff(period, [startDate, endDate]) {
        setSelected(period);
        setUrl(`/events?startDate=${toYearMonthDay(startDate)}&endDate=${toYearMonthDay(endDate)}`);
    }
    
    const color = (name) => selected === name ? purple : muted;

    return ( 
        <>
            <nav className="secondaryNav" aria-label="Last call filters">
                <NavButton innertext="Today"        fontColor={color("today")}    click={() => toggleOnOff("today", getToday())} />
                <NavButton innertext="Tomorrow"     fontColor={color("tomorrow")} click={() => toggleOnOff("tomorrow", getTomorrow())} />
                <NavButton innertext="This weekend" fontColor={color("weekend")}  click={() => toggleOnOff("weekend", getWeekend())} />
                <NavButton innertext="Next 7 days"  fontColor={color("week")}     click={() => toggleOnOff("week", getWeek())} />
            </nav>
        </>
     );
}

export default LastCallLeft;