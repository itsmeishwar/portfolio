import React, { useState } from 'react';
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
import ResumeModal from '../components/ui/ResumeModal';

const LandingPage = () => {
    const [isResumeOpen, setIsResumeOpen] = useState(false);

    return (
        <div className="relative z-0 min-h-screen">
            <Background />
            <ScrollProgress />

            <Navbar onOpenResume={() => setIsResumeOpen(true)} />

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

            <ResumeModal
                isOpen={isResumeOpen}
                onClose={() => setIsResumeOpen(false)}
            />
        </div>
    );
};

export default LandingPage;