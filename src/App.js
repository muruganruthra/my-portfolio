import Hero from './components/Hero';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Projects from './components/Projects';
import Skills from './components/Skill';
import Certification from './components/Certification';
import InternshipConference from './components/InternshipConference';
import Header from './components/Header';
import './App.css';

function App() {
    return (
        <>
            <Header />
            <div id="hero"><Hero /></div>
            <div id="about"><About /></div>
            <div id="skills"><Skills /></div>
            <div id="certifications"><Certification/></div>
            <div id="internship-conference"><InternshipConference /></div>
            <div id="projects"><Projects /></div>
            <div id="contact"><Contact /></div>
            <Footer />
        </>
    );
}

export default App;