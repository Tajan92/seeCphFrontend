import './top-banner.css'
import { Link } from 'react-router';

function TopBanner() {
    return ( 
        <div className="top-banner">
            <div className='top-banner-box'>
            <Link className='top-banner-links'>Event of the week: The Prodigy | Vinyl Room Package</Link>
            <Link to="/about#organizers" className='top-banner-links'>Organizer? List your events for free</Link>
            </div>
        </div>
     );
}

export default TopBanner;