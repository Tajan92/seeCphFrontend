import FrontpageIntro from '../features/frontpage-intro/Frontpage-intro'
import EventHighlightSlider from '../features/eventHighlight/event-highlight-slider/event-highlight-slider'

function Frontpage() {
    return ( 
        <>
            <FrontpageIntro/>
            <EventHighlightSlider />
        </>
     );
}

export default Frontpage;