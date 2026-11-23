import nyhavn from './nyhavn.svg';
import './frontpage-intro.css'


function FrontpageIntro() {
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
                    <input type="search" id='category-input' placeholder='Concerts, flea markets, jazz…' className='select-box'/>
                    <select className='select-box'>
                        <option>Date component here</option>
                    </select>
                    <select defaultValue="All" className='select-box'>
                        <option>All</option>
                        <option>København K</option>
                        <option>København V</option>
                        <option>København S</option>
                        <option>København N</option>
                        <option>København Ø</option>
                        <option>København NV</option>
                        <option>Frederiksberg / Frederiksberg C</option>
                        <option>Valby</option>
                    </select>
                </div>
                <button className='explore-btn'>Explore events</button>
                </div>
                </div>
        </div>
     );
}

export default FrontpageIntro;