import React from "react";
import { motion } from "framer-motion";
import { FaCode, FaReact, FaPaintBrush, FaCube } from "react-icons/fa";

import { styles } from "../../styles";
import { fadeIn, textVariant } from "../../utils/motion";
import { SectionWrapper } from "../../hoc";

const services = [
    { title: "UI/UX Design", icon: FaPaintBrush },
    { title: "Frontend Development", icon: FaCode },
    { title: "Mobile Apps", icon: FaCube },
    { title: "React & Next.js", icon: FaReact },
];

const ServiceCard = ({ index, title, icon: Icon }) => (
    <motion.div
        variants={fadeIn("up", "spring", index * 0.1, 0.6)}
        whileHover={{ y: -6 }}
        transition={{ duration: 0.25 }}
        className="xs:w-[240px] w-full border border-black-100 rounded-xl p-8 flex flex-col items-center gap-4 bg-tertiary/70 backdrop-blur-sm hover:border-white-100 transition-colors"
    >
        <div className="w-16 h-16 rounded-full border border-black-100 flex items-center justify-center transition-transform duration-300 hover:scale-110">
            <Icon className="w-7 h-7 text-white-100" />
        </div>
        <h3 className="text-white-100 text-[17px] font-bold text-center">
            {title}
        </h3>
    </motion.div>
);

const About = () => {
    return (
        <>
            <motion.div variants={textVariant()}>
                <p className={styles.sectionSubText}>About</p>
                <h2 className={styles.sectionHeadText}>Overview</h2>
            </motion.div>

            <motion.p
                variants={fadeIn("", "", 0.1, 1)}
                className="mt-6 text-secondary text-[16px] max-w-3xl leading-[30px]"
            >
                UI/UX Designer and Front-End Developer working with Figma, HTML, CSS,
                JavaScript, React and Flutter. I focus on wireframes, prototypes and
                responsive interfaces, and I build clean, user-centered products.
            </motion.p>

            <div className="mt-12 flex flex-wrap gap-6">
                {services.map((service, index) => (
                    <ServiceCard key={service.title} index={index} {...service} />
                ))}
            </div>
        </>
    );
};

export default SectionWrapper(About, "about");