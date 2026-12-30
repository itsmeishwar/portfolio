import React from "react";
import { motion } from "framer-motion";
import { styles } from "../../styles";
import { SectionWrapper } from "../../hoc";
import { fadeIn, textVariant } from "../../utils/motion";

const groups = [
    {
        label: "Design",
        items: ["Figma", "Wireframing", "Prototyping", "Design systems", "User research"],
    },
    {
        label: "Frontend",
        items: ["React.js", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS", "HTML5", "CSS3"],
    },
    {
        label: "Mobile",
        items: ["Flutter", "Dart", "Firebase"],
    },
    {
        label: "Backend",
        items: ["Node.js", "Express", "PostgreSQL", "REST APIs"],
    },
    {
        label: "Tools",
        items: ["Git", "GitHub", "Postman"],
    },
];

const Skills = () => {
    return (
        <>
            <motion.div variants={textVariant()}>
                <p className={styles.sectionSubText}>Skills</p>
                <h2 className={styles.sectionHeadText}>Tech stack</h2>
            </motion.div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {groups.map((group, index) => (
                    <motion.div
                        key={group.label}
                        variants={fadeIn("up", "spring", index * 0.1, 0.6)}
                        className="border-t border-black-100 pt-4"
                    >
                        <h3 className="text-white-100 text-sm font-bold uppercase tracking-wider mb-3">
                            {group.label}
                        </h3>
                        <p className="text-secondary text-[15px] leading-8">
                            {group.items.join(", ")}
                        </p>
                    </motion.div>
                ))}
            </div>
        </>
    );
};

export default SectionWrapper(Skills, "skills");