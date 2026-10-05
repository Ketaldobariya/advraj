import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import About from "../../components/sections/About";
import Contact from "../../components/sections/Contact";
import FAQ from "../../components/sections/FAQ";
import Hero from "../../components/sections/Herosection";
import Process from "../../components/sections/OurProcess";
import Services from "../../components/sections/Services";
import WhyChooseUs from "../../components/sections/WhyChooseUs";

export default function HomePage() {
    const location = useLocation();

    useEffect(() => {
        const targetId = location.state?.scrollTo;
        if (!targetId) return;

        const timeout = window.setTimeout(() => {
            document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);

        return () => window.clearTimeout(timeout);
    }, [location.key, location.pathname, location.state]);

    return (
        <div>
            <Hero />
            <About />
            <Services/>
            <WhyChooseUs/>
            <Process/>
            <Contact/>
            <FAQ />
        </div>
    )
}
