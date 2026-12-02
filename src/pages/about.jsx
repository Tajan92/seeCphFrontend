import SecondarySetup from "../components/secondary-setup/secondary-setup";
import AboutInfo from "../components/about-content/about-info/about-info";
import AboutNav from "../components/about-content/about-nav/about-nav";

function About() {
    return ( 
        <>
            <SecondarySetup box1={<AboutNav/>} box2={<AboutInfo/>} />
        </>
     );
}

export default About;