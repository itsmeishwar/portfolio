import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { styles } from '../../styles';
import SocialLinks from '../ui/SocialLinks';
import { FaSearch, FaArrowRight, FaCode, FaPaintBrush } from 'react-icons/fa';

const Hero = ({ onOpenSearch }) => {
    const [text, setText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [loopNum, setLoopNum] = useState(0);
    const [delta, setDelta] = useState(250 - Math.random() * 100);
    const toRotate = ["UI/UX Designer", "Front-End Developer", "Figma Expert", "React & Flutter Builder"];
    const period = 2000;

    useEffect(() => {
        let ticker = setInterval(() => {
            tick();
        }, delta);

        return () => { clearInterval(ticker) };
    }, [text, delta]);

    const tick = () => {
        let i = loopNum % toRotate.length;
        let fullText = toRotate[i];
        let updatedText = isDeleting
            ? fullText.substring(0, text.length - 1)
            : fullText.substring(0, text.length + 1);

        setText(updatedText);

        if (isDeleting) {
            setDelta(prevDelta => prevDelta / 2);
        }

        if (!isDeleting && updatedText === fullText) {
            setIsDeleting(true);
            setDelta(period);
        } else if (isDeleting && updatedText === '') {
            setIsDeleting(false);
            setLoopNum(loopNum + 1);
            setDelta(500);
        } else {
            if (isDeleting) {
                setDelta(100);
            }
        }
    };

    return (
        <section className="relative w-full min-h-screen mx-auto overflow-hidden">
            {/* Ambient background glow */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-violet-600/15 rounded-full blur-3xl pointer-events-none" />

            <div className={`${styles.paddingX} relative max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between min-h-screen pt-24 lg:pt-0 gap-10 lg:gap-16`}>
                {/* Left Column - Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex-1 z-10 text-center lg:text-left pt-6 lg:pt-0"
                >
                    {/* Live Availability Badge & Search trigger */}
                    <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-6">
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold shadow-sm"
                        >
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                            <span>Available for Full-Time & Freelance</span>
                        </motion.div>

                        {onOpenSearch && (
                            <button
                                onClick={onOpenSearch}
                                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 border border-gray-300 dark:border-white/10 text-xs text-gray-700 dark:text-gray-300 font-medium transition-colors cursor-pointer"
                                title="Press Ctrl+K or Cmd+K"
                            >
                                <FaSearch size={10} className="text-violet-500" />
                                <span>Quick Search</span>
                                <kbd className="hidden sm:inline px-1.5 py-0.2 bg-gray-200 dark:bg-gray-800 text-[10px] rounded font-mono">⌘K</kbd>
                            </button>
                        )}
                    </div>

                    {/* Eyebrow Text */}
                    <motion.p
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="text-gray-600 dark:text-secondary uppercase tracking-wider text-sm md:text-base font-semibold mb-2"
                    >
                        Hello, I'm
                    </motion.p>

                    {/* Name */}
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="text-4xl sm:text-5xl lg:text-6xl font-black mb-4 text-gray-900 dark:text-white tracking-tight"
                    >
                        <span>Ishwar</span>{" "}
                        <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-500 bg-clip-text text-transparent">
                            Awasthi
                        </span>
                    </motion.h1>

                    {/* Animated Typing Tagline */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="text-lg sm:text-xl lg:text-2xl text-gray-900 dark:text-white font-medium mb-6 min-h-[40px] flex items-center justify-center lg:justify-start gap-2"
                    >
                        <span className="text-secondary text-base sm:text-lg">Specializing in</span>
                        <span className="text-violet-600 dark:text-violet-400 font-bold border-b-2 border-violet-500 pb-0.5">
                            {text}
                        </span>
                        <span className="animate-pulse text-violet-500 font-bold">|</span>
                    </motion.div>

                    {/* Description */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                        className="text-gray-600 dark:text-secondary text-sm sm:text-base max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
                    >
                        Designing human-centered, pixel-perfect digital experiences in Figma and transforming them into robust, high-performance web & mobile applications with React, Tailwind, and Flutter.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 1.0 }}
                        className="flex flex-col sm:flex-row gap-4 mb-10 justify-center lg:justify-start"
                    >
                        <a
                            href="#projects"
                            className="group relative px-8 py-3.5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-violet-500/50 flex items-center justify-center gap-2"
                        >
                            <span>Explore Projects</span>
                            <FaArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                        </a>
                        <div className="p-[1.5px] rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-violet-500/25">
                            <a
                                href="#contact"
                                className="block px-8 py-3 bg-white dark:bg-primary text-gray-900 dark:text-white font-bold rounded-[10px] transition-colors hover:bg-transparent hover:text-white text-center"
                            >
                                Let's Talk
                            </a>
                        </div>
                    </motion.div>

                    {/* Social Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 1.2 }}
                        className="flex justify-center lg:justify-start"
                    >
                        <SocialLinks />
                    </motion.div>
                </motion.div>

                {/* Right Column - Profile Image */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex-1 relative z-10 flex items-center justify-center lg:justify-end pb-12 lg:pb-0"
                >
                    <motion.div
                        animate={{
                            y: [0, -15, 0],
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            repeatType: 'reverse',
                            ease: 'easeInOut'
                        }}
                        className="relative"
                    >
                        {/* Animated Glowing Border */}
                        <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 opacity-75 blur-2xl animate-glow-pulse"></div>

                        {/* Image Container */}
                        <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
                            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 p-1.5 shadow-2xl">
                                <div className="w-full h-full rounded-full bg-white dark:bg-primary overflow-hidden">
                                    <img
                                        src="/image.png"
                                        alt="Ishwar Awasthi"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Floating Experience Badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 1.2, duration: 0.5 }}
                            className="absolute -bottom-4 -left-4 sm:bottom-4 sm:-left-6 bg-white dark:bg-[#151030] p-3.5 rounded-2xl shadow-xl border border-gray-200 dark:border-violet-500/30 flex items-center gap-3 backdrop-blur-md"
                        >
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white">
                                <FaPaintBrush size={18} />
                            </div>
                            <div>
                                <p className="text-xs text-secondary font-semibold">UI/UX & Code</p>
                                <p className="text-sm font-bold text-gray-900 dark:text-white">Design to Product</p>
                            </div>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Down Indicator */}
            <div className="absolute bottom-6 w-full flex justify-center items-center z-10">
                <a href="#about" aria-label="Scroll to About section">
                    <div className="w-[32px] h-[56px] rounded-3xl border-2 border-gray-400 dark:border-secondary flex justify-center items-start p-2 hover:border-violet-500 transition-colors">
                        <motion.div
                            animate={{
                                y: [0, 20, 0]
                            }}
                            transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                repeatType: 'loop'
                            }}
                            className="w-2.5 h-2.5 rounded-full bg-violet-600 dark:bg-violet-400 mb-1"
                        />
                    </div>
                </a>
            </div>
        </section>
    );
};

export default Hero;
