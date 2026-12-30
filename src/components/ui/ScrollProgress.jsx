import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const ScrollProgress = () => {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <motion.div
            aria-hidden="true"
            className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-[var(--accent)] shadow-[0_1px_4px_rgba(45,101,81,0.35)]"
            style={{ scaleX }}
        />
    );
};

export default ScrollProgress;