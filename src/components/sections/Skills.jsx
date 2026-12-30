import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { styles } from "../../styles";
import { SectionWrapper } from "../../hoc";
import { fadeIn, textVariant } from "../../utils/motion";
import {
    FaReact, FaFigma, FaNodeJs, FaGitAlt, FaHtml5, 
    FaCss3Alt, FaJsSquare, FaDatabase, FaLayerGroup, FaMobileAlt
} from "react-icons/fa";
import {
    SiTailwindcss, SiTypescript, SiFlutter, SiDart, 
    SiPostgresql, SiMongodb, SiFirebase, SiNextdotjs,
    SiExpress, SiPostman
} from "react-icons/si";

const categories = [
    { id: "all", label: "All Skills" },
    { id: "frontend", label: "Frontend" },
    { id: "design", label: "UI/UX Design" },
    { id: "mobile", label: "Mobile Dev" },
    { id: "backend", label: "Backend & DB" },
    { id: "tools", label: "Tools & DevOps" },
];

const skills = [
    {
        name: "Figma & Wireframing",
        category: "design",
        level: 95,
        status: "Expert",
        description: "Design systems, auto-layout, wireframes, interactive prototyping & design-to-code handoff.",
        icon: FaFigma,
        color: "from-purple-500 to-pink-500",
        iconColor: "#F24E1E",
    },
    {
        name: "React.js & Next.js",
        category: "frontend",
        level: 90,
        status: "Advanced",
        description: "Modern hooks, context API, component architecture, SSR/SSG, state management.",
        icon: FaReact,
        color: "from-cyan-500 to-blue-600",
        iconColor: "#61DAFB",
    },
    {
        name: "JavaScript (ES6+) & TypeScript",
        category: "frontend",
        level: 88,
        status: "Advanced",
        description: "Modern asynchronous programming, type safety, modular structures, DOM manipulation.",
        icon: SiTypescript,
        color: "from-blue-500 to-indigo-600",
        iconColor: "#3178C6",
    },
    {
        name: "Tailwind CSS & Styling",
        category: "frontend",
        level: 95,
        status: "Expert",
        description: "Utility-first modern responsive interfaces, custom design tokens, dark mode theming.",
        icon: SiTailwindcss,
        color: "from-teal-400 to-cyan-500",
        iconColor: "#38BDF8",
    },
    {
        name: "Flutter & Dart",
        category: "mobile",
        level: 85,
        status: "Proficient",
        description: "Cross-platform mobile apps for Android and iOS, clean architecture, native device features.",
        icon: SiFlutter,
        color: "from-sky-400 to-blue-600",
        iconColor: "#02569B",
    },
    {
        name: "Node.js & Express",
        category: "backend",
        level: 82,
        status: "Proficient",
        description: "RESTful API design, authentication (JWT/OAuth), middleware pipelines, server architecture.",
        icon: FaNodeJs,
        color: "from-emerald-500 to-green-600",
        iconColor: "#68A063",
    },
    {
        name: "PostgreSQL & Databases",
        category: "backend",
        level: 80,
        status: "Proficient",
        description: "Relational schema design, SQL queries, indexing, migrations, and ORM integrations.",
        icon: SiPostgresql,
        color: "from-blue-600 to-indigo-700",
        iconColor: "#4169E1",
    },
    {
        name: "Firebase & Cloud Services",
        category: "backend",
        level: 85,
        status: "Advanced",
        description: "Firestore, Realtime Database, Cloud Functions, Authentication, and Hosting.",
        icon: SiFirebase,
        color: "from-amber-500 to-orange-600",
        iconColor: "#FFCA28",
    },
    {
        name: "Git & GitHub Version Control",
        category: "tools",
        level: 90,
        status: "Advanced",
        description: "Branching strategies, collaborative workflows, pull requests, CI/CD basic pipelines.",
        icon: FaGitAlt,
        color: "from-orange-500 to-red-600",
        iconColor: "#F05032",
    },
    {
        name: "UI Prototyping & User Research",
        category: "design",
        level: 92,
        status: "Expert",
        description: "User journey mapping, usability testing, heuristics evaluation, persona creation.",
        icon: FaLayerGroup,
        color: "from-violet-500 to-purple-600",
        iconColor: "#8B5CF6",
    },
    {
        name: "HTML5 & Modern CSS3",
        category: "frontend",
        level: 98,
        status: "Expert",
        description: "Semantic HTML5, CSS Grid, Flexbox, keyframe animations, accessibility (a11y).",
        icon: FaHtml5,
        color: "from-orange-600 to-amber-600",
        iconColor: "#E34F26",
    },
    {
        name: "Postman & API Testing",
        category: "tools",
        level: 85,
        status: "Proficient",
        description: "API testing, endpoint documentation, mock servers, automated test collections.",
        icon: SiPostman,
        color: "from-orange-500 to-rose-600",
        iconColor: "#FF6C37",
    },
];

const SkillCard = ({ skill, index }) => {
    const Icon = skill.icon;

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="w-full"
        >
            <Tilt
                options={{ max: 15, scale: 1.02, speed: 400 }}
                className="h-full bg-white dark:bg-tertiary p-6 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-violet-500/50 shadow-lg hover:shadow-2xl transition-all flex flex-col justify-between group relative overflow-hidden"
            >
                {/* Background ambient glow on hover */}
                <div className={`absolute -top-16 -right-16 w-32 h-32 rounded-full bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-15 blur-2xl transition-opacity duration-500 pointer-events-none`} />

                <div>
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-black-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-gray-200 dark:border-white/5 shadow-inner">
                            <Icon size={24} style={{ color: skill.iconColor }} />
                        </div>
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-gray-100 dark:bg-black-100 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-800 group-hover:border-violet-500/50 transition-colors">
                            {skill.status}
                        </span>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-violet-500 dark:group-hover:text-violet-400 transition-colors">
                        {skill.name}
                    </h3>
                    <p className="text-xs text-secondary leading-relaxed mb-6">
                        {skill.description}
                    </p>
                </div>

                {/* Progress Bar */}
                <div className="w-full">
                    <div className="flex justify-between text-xs font-semibold mb-1.5 text-gray-600 dark:text-gray-400">
                        <span>Proficiency</span>
                        <span className="text-violet-600 dark:text-violet-400">{skill.level}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-gray-200 dark:bg-black-100 overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.2 + index * 0.05, ease: "easeOut" }}
                            className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                        />
                    </div>
                </div>
            </Tilt>
        </motion.div>
    );
};

const Skills = () => {
    const [activeTab, setActiveTab] = useState("all");

    const filteredSkills = activeTab === "all"
        ? skills
        : skills.filter((s) => s.category === activeTab);

    return (
        <>
            <motion.div variants={textVariant()}>
                <p className={styles.sectionSubText}>Technical Expertise & Design Stack</p>
                <h2 className={styles.sectionHeadText}>Skills & Tech Stack.</h2>
            </motion.div>

            <motion.p
                variants={fadeIn("", "", 0.1, 1)}
                className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]"
            >
                A comprehensive showcase of my technical and design capabilities. From crafting pixel-perfect UI/UX design systems in Figma to developing scalable web & mobile apps with React, Flutter, and Node.js.
            </motion.p>

            {/* Category Filter Pills */}
            <motion.div
                variants={fadeIn("", "", 0.2, 1)}
                className="mt-10 flex flex-wrap gap-2.5 sm:gap-3"
            >
                {categories.map((cat) => (
                    <button
                        key={cat.id}
                        onClick={() => setActiveTab(cat.id)}
                        className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                            activeTab === cat.id
                                ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/30 scale-105"
                                : "bg-white dark:bg-tertiary text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-black-100 border border-gray-200 dark:border-gray-800"
                        }`}
                    >
                        {cat.label}
                    </button>
                ))}
            </motion.div>

            {/* Skills Grid */}
            <motion.div
                layout
                className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
                <AnimatePresence>
                    {filteredSkills.map((skill, index) => (
                        <SkillCard key={skill.name} skill={skill} index={index} />
                    ))}
                </AnimatePresence>
            </motion.div>

            {/* Highlights Bar */}
            <motion.div
                variants={fadeIn("up", "spring", 0.4, 0.75)}
                className="mt-14 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-violet-900/20 via-purple-900/10 to-indigo-900/20 border border-violet-500/20 backdrop-blur-sm grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-center"
            >
                <div>
                    <h4 className="text-2xl font-black text-violet-600 dark:text-violet-400">12+</h4>
                    <p className="text-xs text-secondary mt-1 font-semibold">Core Technologies</p>
                </div>
                <div>
                    <h4 className="text-2xl font-black text-cyan-600 dark:text-cyan-400">100%</h4>
                    <p className="text-xs text-secondary mt-1 font-semibold">Responsive Design</p>
                </div>
                <div>
                    <h4 className="text-2xl font-black text-emerald-600 dark:text-emerald-400">Figma & Code</h4>
                    <p className="text-xs text-secondary mt-1 font-semibold">Seamless Handoff</p>
                </div>
                <div>
                    <h4 className="text-2xl font-black text-pink-600 dark:text-pink-400">Cross-Platform</h4>
                    <p className="text-xs text-secondary mt-1 font-semibold">Web & Mobile Apps</p>
                </div>
            </motion.div>
        </>
    );
};

export default SectionWrapper(Skills, "skills");
