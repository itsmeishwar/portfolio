import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { styles } from '../../styles';
import SocialLinks from '../ui/SocialLinks';
import { FaArrowRight, FaDownload, FaArrowDown } from 'react-icons/fa';

const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const Hero = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start start', 'end start'],
    });
    const yImage = useTransform(scrollYProgress, [0, 1], [0, 120]);
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

    return (
        <section ref={ref} className="relative w-full min-h-screen mx-auto">
            <div className={`${styles.paddingX} relative max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between min-h-screen pt-24 lg:pt-0 gap-10 lg:gap-16`}>
                {/* Left Column - Content */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="flex-1 z-10 text-center lg:text-left pt-6 lg:pt-0"
                >
                    <motion.p
                        variants={item}
                        className="inline-flex items-center gap-2 text-secondary uppercase tracking-[0.2em] text-xs sm:text-sm font-semibold mb-4"
                    >
                        <span className="inline-block w-8 h-[1px] bg-secondary" />
                        UI/UX Designer &amp; Front-End Developer
                    </motion.p>

                    {/* Name with line-masked reveal */}
                    <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-black mb-6 text-white-100 tracking-tight leading-[1.05]">
                        <span className="block overflow-hidden">
                            <motion.span
                                variants={item}
                                className="inline-block"
                            >
                                Ishwar
                            </motion.span>
                        </span>
                        <span className="block overflow-hidden">
                            <motion.span
                                variants={item}
                                className="inline-block text-secondary"
                            >
                                Awasthi
                            </motion.span>
                        </span>
                    </h1>

                    <motion.p
                        variants={item}
                        className="text-secondary text-sm sm:text-base max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
                    >
                        I design interfaces in Figma and build them for the web and mobile with React, Tailwind and Flutter.
                    </motion.p>

                    <motion.div
                        variants={item}
                        className="flex flex-col sm:flex-row gap-4 mb-10 justify-center lg:justify-start"
                    >
                        <a
                            href="#projects"
                            className="group px-8 py-3.5 bg-white-100 text-primary font-bold rounded-lg transition-all hover:opacity-80 flex items-center justify-center gap-2"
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
                        <a
                            href="/resource/Ishwar_Awasthi_CV.pdf"
                            download="Ishwar_Awasthi_CV.pdf"
                            className="group px-8 py-3.5 border border-black-100 text-secondary font-bold rounded-lg transition-colors hover:border-white-100 hover:text-white-100 flex items-center justify-center gap-2"
                        >
                            <FaDownload size={13} className="group-hover:translate-y-0.5 transition-transform" />
                            <span>CV</span>
                        </a>
                    </motion.div>

                    <motion.div
                        variants={item}
                        className="flex justify-center lg:justify-start"
                    >
                        <SocialLinks />
                    </motion.div>
                </motion.div>

                {/* Right Column - Profile Image */}
                <motion.div
                    style={{ y: yImage, opacity }}
                    className="flex-1 relative z-10 flex items-center justify-center lg:justify-end pb-12 lg:pb-0"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
                        className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96"
                    >
                        {/* Constrained hairline orbit */}
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
                            className="absolute -inset-6 rounded-full border border-dashed border-black-100"
                        >
                            <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-white-100" />
                        </motion.div>

                        {/* Still ring */}
                        <div className="absolute -inset-3 rounded-full border border-black-100" />

                        <div className="relative w-full h-full rounded-full border border-black-100 p-1.5">
                            <div className="w-full h-full rounded-full bg-tertiary overflow-hidden">
                                <img
                                    src="/image.png"
                                    alt="Ishwar Awasthi"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Down Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="absolute bottom-6 w-full flex justify-center items-center z-10"
            >
                <a href="#about" aria-label="Scroll to About section" className="group flex flex-col items-center gap-2">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-secondary group-hover:text-white-100 transition-colors">
                        Scroll
                    </span>
                    <motion.span
                        animate={{ y: [0, 5, 0] }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                        className="text-secondary group-hover:text-white-100 transition-colors"
                    >
                        <FaArrowDown size={12} />
                    </motion.span>
                </a>
            </motion.div>
        </section>
    );
};

export default Hero;