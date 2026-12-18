import NavButton from "../../../components/nav-button/nav-button";
import '../../../App.css'

function AboutNav() {
    return ( 
        <nav className="secondaryNav" aria-label="About sections">
            <NavButton innertext={"Our story"} link={"#our-story"} />
            <NavButton innertext={"How it works?"} link={"#how"}/>
            <NavButton innertext={"Organizers"} link={"#organizers"}/>
            <NavButton innertext={"Faq"} link={"#faq"}/>
            <NavButton innertext={"Contact"} link={"#contact"}/>
        </nav>
     );
}

export default AboutNav;