import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/ui/Navbar';
import Background from '../components/ui/Background';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Skills from '../components/sections/Skills';
import Experience from '../components/sections/Experience';
import Works from '../components/sections/Works';
import Certificates from '../components/sections/Certificates';
import BlogSection from '../components/sections/BlogSection';
import Contact from '../components/sections/Contact';
import Footer from '../components/ui/Footer';
import ScrollProgress from '../components/ui/ScrollProgress';

const LandingPage = () => {
    const location = useLocation();

    useEffect(() => {
        if (!location.hash) return;

        const frame = window.requestAnimationFrame(() => {
            document.getElementById(location.hash.slice(1))?.scrollIntoView();
        });
        return () => window.cancelAnimationFrame(frame);
    }, [location.hash]);

    return (
        <div className="relative z-0 min-h-screen">
            <Background />
            <ScrollProgress />

            <Navbar />

            <div className="relative z-10">
                <Hero />
            </div>

            <div className="relative z-10">
                <About />
                <Skills />
                <Experience />
                <Works />
                <Certificates />
                <BlogSection />
                <Contact />
            </div>

            <div className="relative z-10">
                <Footer />
            </div>

        </div>
    );
};

export default LandingPage;