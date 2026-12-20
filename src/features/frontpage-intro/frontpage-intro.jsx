import nyhavn from '../../assets/nyhavn.webp';
import './frontpage-intro.css'
import { fetchData } from '../../util/api/fetch.js';
import { useState, useEffect } from 'react';
import { useNavigate } from "react-router";


function FrontpageIntro() {
    const [activeCategories, setActiveCategories] = useState([]);
    const [activeAreas, setActiveAreas] = useState([]);

    const [what, setWhat] = useState("");
    const [when, setWhen] = useState("");
    const [where, setWhere] = useState("All");
    const navigate = useNavigate();

    const minDate = new Date().toLocaleDateString("sv-SE");
    const nextYear = new Date();
    nextYear.setMonth(nextYear.getMonth() + 18);
    const maxDate = nextYear.toLocaleDateString("sv-SE"); 

    useEffect(() => {
        fetchData("/events/active-categories", (data) => setActiveCategories(data), "GET")
        fetchData("/events/areas", (data) => setActiveAreas(data), "GET");
    }, []);

    const directToFindEvents = () => {
        const params = new URLSearchParams();

        if (what.trim()) params.set("search", what.trim());

        if (when) {
            params.set("startDate", when);
            params.set("endDate", when);
        }
        
        if (where !== "All") params.set("area", where);

        navigate(`/find-events?${params}`);
    }

    return ( 
        <div className='frontpage-intro'>
            <div className='image-box'>
                <img className='nyhavn-img' src={nyhavn} alt="Nyhavn" fetchPriority="high"></img>
            </div>
            <div className='welcome-box'>
                <div className='welcome-text'>
                    <h2>Events all around Copenhagen</h2>
                </div>
            <div className='search-box'>
                <div className='text-box'>
                    <h1>What</h1>
                    <h1>When</h1>
                    <h1>Where</h1>
                </div>
                <div className='input-box'>
                        <input type="search" list="search-suggestions" placeholder="Theatre, Comedy, Rock..." className="select-box"
                            value={what} onChange={(e) => setWhat(e.target.value)} />
                        <datalist id="search-suggestions">
                            {activeCategories.map(s => (
                            <option key={s} value={s} />
                            ))}
                        </datalist>
                            <input className="select-box" type="date" min={minDate} max={maxDate}
                                value={when} onChange={(e) => setWhen(e.target.value)} onClick={(e) => e.target.showPicker()} />
                        <select className="select-box" value={where} onChange={(e) => setWhere(e.target.value)}>
                            <option value="All">All</option>
                            {activeAreas.map((area) => <option key={area} value={area}>{area}</option>)}
                        </select>
                </div>
                    <button type="button" onClick={directToFindEvents} className="explore-btn">Explore events</button>
                </div>
                </div>
        </div>
     );
}

export default FrontpageIntro;