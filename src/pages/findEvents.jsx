import SecondarySetup from "../components/secondary-setup/secondary-setup";
import SearchAndFilter from "../components/search-and-filter/search-and-filter";

function FindEvents() {
    return ( 
        <>
            <SecondarySetup box1={<SearchAndFilter/>} />
        </>
     );
}

export default FindEvents;