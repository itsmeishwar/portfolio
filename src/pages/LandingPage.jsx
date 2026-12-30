import React, { useState, useEffect } from 'react';
import Navbar from '../components/ui/Navbar';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Skills from '../components/sections/Skills';
import Experience from '../components/sections/Experience';
import Works from '../components/sections/Works';
import Certificates from '../components/sections/Certificates';
import BlogSection from '../components/sections/BlogSection';
import Contact from '../components/sections/Contact';
import StarsCanvas from '../components/canvas/Stars';
import Footer from '../components/ui/Footer';
import ScrollProgress from '../components/ui/ScrollProgress';
import CommandPalette from '../components/ui/CommandPalette';
import ResumeModal from '../components/ui/ResumeModal';

const LandingPage = () => {
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isResumeOpen, setIsResumeOpen] = useState(false);

    // Global keyboard shortcut for Ctrl+K / Cmd+K
    useEffect(() => {
        const handleKeyDown = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setIsSearchOpen((prev) => !prev);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    return (
        <div className="relative z-0 bg-primary min-h-screen">
            {/* Top scroll progress bar */}
            <ScrollProgress />

            {/* Navbar & Hero */}
            <div className="bg-primary bg-cover bg-no-repeat bg-center">
                <Navbar 
                    onOpenSearch={() => setIsSearchOpen(true)}
                    onOpenResume={() => setIsResumeOpen(true)}
                />
                <Hero onOpenSearch={() => setIsSearchOpen(true)} />
            </div>

            {/* Main Sections */}
            <About />
            <Skills />
            <Experience />
            <Works />
            <Certificates />
            <BlogSection />
            <Contact />
            
            {/* 3D Background Stars */}
            <StarsCanvas />

            {/* Footer */}
            <Footer />

            {/* Command Palette Modal */}
            <CommandPalette 
                isOpen={isSearchOpen} 
                onClose={() => setIsSearchOpen(false)}
                onOpenResume={() => {
                    setIsSearchOpen(false);
                    setIsResumeOpen(true);
                }}
            />

            {/* Interactive Resume Modal */}
            <ResumeModal 
                isOpen={isResumeOpen} 
                onClose={() => setIsResumeOpen(false)} 
            />
        </div>
    );
};

export default LandingPage;
