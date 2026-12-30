import React from 'react';
import { motion } from 'framer-motion';
import { styles } from '../../styles';
import SocialLinks from '../ui/SocialLinks';
import { FaArrowRight } from 'react-icons/fa';

const Hero = () => {
    return (
        <section className="relative w-full min-h-screen mx-auto">
            <div className={`${styles.paddingX} relative max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between min-h-screen pt-24 lg:pt-0 gap-10 lg:gap-16`}>
                {/* Left Column - Content */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="flex-1 z-10 text-center lg:text-left pt-6 lg:pt-0"
                >
                    <p className="text-secondary uppercase tracking-wider text-sm font-semibold mb-2">
                        UI/UX Designer &amp; Front-End Developer
                    </p>

                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 text-white-100 tracking-tight"
                    >
                        Ishwar Awasthi
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="text-secondary text-sm sm:text-base max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
                    >
                        I design interfaces in Figma and build them for the web and mobile with React, Tailwind and Flutter.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="flex flex-col sm:flex-row gap-4 mb-10 justify-center lg:justify-start"
                    >
                        <a
                            href="#projects"
                            className="group px-8 py-3.5 bg-white-100 text-primary font-bold rounded-lg transition-opacity hover:opacity-80 flex items-center justify-center gap-2"
                        >
                            <span>Projects</span>
                            <FaArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a
                            href="#contact"
                            className="px-8 py-3.5 border border-white-100 text-white-100 font-bold rounded-lg transition-colors hover:bg-white-100 hover:text-primary text-center"
                        >
                            Contact
                        </a>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                        className="flex justify-center lg:justify-start"
                    >
                        <SocialLinks />
                    </motion.div>
                </motion.div>

                {/* Right Column - Profile Image */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="flex-1 relative z-10 flex items-center justify-center lg:justify-end pb-12 lg:pb-0"
                >
                    <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
                        <div className="absolute inset-0 rounded-full border border-black-100 p-1.5">
                            <div className="w-full h-full rounded-full bg-tertiary overflow-hidden">
                                <img
                                    src="/image.png"
                                    alt="Ishwar Awasthi"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Down Indicator */}
            <div className="absolute bottom-6 w-full flex justify-center items-center z-10">
                <a href="#about" aria-label="Scroll to About section">
                    <div className="w-[32px] h-[56px] rounded-3xl border border-secondary flex justify-center items-start p-2 hover:border-white-100 transition-colors">
                        <motion.div
                            animate={{ y: [0, 20, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="w-2.5 h-2.5 rounded-full bg-white-100 mb-1"
                        />
                    </div>
                </a>
            </div>
        </section>
    );
};

export default Hero;