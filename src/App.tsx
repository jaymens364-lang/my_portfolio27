import About from "./Components/About";
import BackgroundArt from "./Components/BackgroundArt";
import Hero from "./Components/Hero";
import Navbar from "./Components/Navbar";
import Projects from "./Components/Projects";
import Skills from "./Components/Skills";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";

export default function App(){
    return(
        <>
        <BackgroundArt/>
        <Navbar/>
        <main>
            <Hero/>
            <About/>
            <Projects/>
            <Skills/>
            <Contact/>
        </main>
        <Footer/>
        </>
    );
}




