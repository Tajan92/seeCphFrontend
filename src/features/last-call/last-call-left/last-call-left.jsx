import NavButton from "../../../components/nav-button/nav-button";
import '../../../App.css'
import { useEffect } from "react";

function LastCallLeft({ setUrl }) {
    const today = new Date();

    function thisWeekend() {
        const day = today.getDay();                      // 0 = Sunday, 6 = Saturday
        if (day === 0) return url(today, today);    // Sunday: only today is left
        if (day === 6) return url(today, addDays(today, 1));
        const saturday = addDays(today, 6 - day);
        return url(saturday, addDays(saturday, 1));
    }

    useEffect(() => {
    setUrl(url(today, today));
}, []);

    return ( 
        <>
            <nav className="secondaryNav" aria-label="Last call filters">
                <NavButton innertext="Today" click={() => setUrl(url(today, today))} />
                <NavButton innertext="Tomorrow" click={() => setUrl(url(addDays(today, 1), addDays(today, 1)))} />
                <NavButton innertext="This Weekend" click={() => setUrl(thisWeekend())} />
                <NavButton innertext="Next 7 days" click={() => setUrl(url(today, addDays(today, 6)))} />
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