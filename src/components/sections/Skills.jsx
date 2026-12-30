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

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {groups.map((group, index) => (
                    <motion.div
                        key={group.label}
                        variants={fadeIn("up", "spring", index * 0.1, 0.6)}
                        className="border border-black-100 rounded-xl p-6 bg-tertiary/90 hover:border-[var(--accent-blue)] transition-colors"
                    >
                        <div className="flex items-center gap-2 mb-4">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-coral)]" />
                            <h3 className="text-white-100 text-sm font-bold uppercase tracking-wider">
                                {group.label}
                            </h3>
                        </div>
                        <ul className="flex flex-wrap gap-2">
                            {group.items.map((skill) => (
                                <li
                                    key={skill}
                                    className="text-secondary text-xs sm:text-[13px] px-2.5 py-1 rounded-md border border-black-100 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                                >
                                    {skill}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                ))}
            </div>
        </>
    );
};

export default SectionWrapper(Skills, "skills");