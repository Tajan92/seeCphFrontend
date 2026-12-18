import FrontpageIntro from '../features/frontpage-intro/frontpage-intro.jsx'
import EventHighlightSlider from '../features/events/eventHighlight/event-highlight-slider/event-highlight-slider'

function Frontpage() {
    return ( 
        <>
            <FrontpageIntro/>
            <EventHighlightSlider />
        </>
     );
}

export default Frontpage;