import About from "../../components/sections/About";
import Contact from "../../components/sections/Contact";
import Hero from "../../components/sections/Herosection";
import Process from "../../components/sections/OurProcess";
import Services from "../../components/sections/Services";
import WhyChooseUs from "../../components/sections/WhyChooseUs";

export default function HomePage() {
    return (
        <div>
            <Hero />
            <About />
            <Services/>
            <WhyChooseUs/>
            <Process/>
            <Contact/>
        </div>
    )
}
