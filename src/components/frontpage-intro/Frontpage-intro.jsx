import nyhavn from '../../assets/nyhavn.svg';
import './frontpage-intro.css'
import { fetchData } from '../../util/fetch';
import { useState, useEffect } from 'react';


function FrontpageIntro() {
    const [activeCategories, setActiveCategories] = useState([]);
    const [activeAreas, setActiveAreas] = useState([]);

    const minDate = new Date().toLocaleDateString("sv-SE");   // "2026-11-25"
    const nextYear = new Date();
    nextYear.setMonth(nextYear.getMonth() + 18);
    const maxDate = nextYear.toLocaleDateString("sv-SE"); 

    useEffect(() => {
        fetchData("https://seecph.theisrud.dk/api/v1/events/active-categories", (data) => setActiveCategories(data), "GET")
        fetchData("https://seecph.theisrud.dk/api/v1/events/areas", (data) => setActiveAreas(data), "GET");
    }, []);

    return ( 
        <div className='frontpage-intro'>
            <div className='image-box'>
                <img className='nyhavn-img' src={nyhavn} alt="Nyhavn"></img>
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
                        <input type="search" id='category-input' list="search-suggestions" placeholder='Theatre, Comedy, Rock...' className='select-box' />
                        <datalist id="search-suggestions">
                            {activeCategories.map(s => (
                            <option key={s} value={s} />
                            ))}
                        </datalist>
                    <input className='select-box' type="date" min={minDate} max={maxDate} onClick={e => e.target.showPicker()}/>
                    <select defaultValue="All" className='select-box'>
                            <option>All</option>
                            {activeAreas.map(area => (
                                <option key={area}>{area}</option>
                            ))}
                    </select>
                </div>
                <button className='explore-btn'>Explore events</button>
                </div>
                </div>
        </div>
     );
}

export default FrontpageIntro;