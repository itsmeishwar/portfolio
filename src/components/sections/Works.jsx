import React, { useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { styles } from "../../styles";
import { SectionWrapper } from "../../hoc";
import { fadeIn, textVariant } from "../../utils/motion";
import {
    FaGithub, FaHotel, FaBookOpen,
    FaUniversity, FaCalculator, FaTimes,
} from "react-icons/fa";

const categories = [
    { id: "all", label: "All" },
    { id: "fullstack", label: "Full-Stack" },
    { id: "mobile", label: "Mobile" },
    { id: "fintech", label: "Web" },
];

const projects = [
    {
        id: "hotel-management",
        category: "fullstack",
        name: "Hotel Management System",
        tagline: "Cloud-based multi-property booking system",
        description:
            "A cloud-based hotel management system with guest CRM, real-time room booking, housekeeping, billing and multi-property support.",
        keyFeatures: [
            "Real-time room availability and booking with Socket.IO",
            "Housekeeping and staff maintenance workflow",
            "Automated billing, invoicing and POS integration",
            "Guest CRM with stay history",
            "Role-based access control",
        ],
        tags: ["Node.js", "Express", "PostgreSQL", "Socket.IO"],
        icon: FaHotel,
        source_code_link: "https://github.com/itsmeishwar/hotel-management-system",
    },
    {
        id: "studymate",
        category: "mobile",
        name: "StudyMate",
        tagline: "Learning companion with OCR question solver",
        description:
            "A Flutter app for students with MCQ quizzes, subject notes, an OCR question solver and progress tracking.",
        keyFeatures: [
            "OCR camera scanning to extract question text",
            "Interactive MCQ quizzes with randomized pools",
            "Categorized study notes and PDF reader",
            "Firebase authentication and cloud sync",
            "Analytics for accuracy and study streaks",
        ],
        tags: ["Flutter", "Dart", "Firebase", "ML Kit"],
        icon: FaBookOpen,
        source_code_link: "https://github.com/itsmeishwar/StudyMate",
    },
    {
        id: "campuspay",
        category: "fintech",
        name: "CampusPay",
        tagline: "Cashless campus payment system",
        description:
            "A digital payment system for campuses: students, vendors and admins can do secure QR-based cashless transactions.",
        keyFeatures: [
            "Dynamic QR code payment scanning",
            "Student wallet top-up and balance ledger",
            "Vendor portal with daily transaction reports",
            "JWT session security",
            "Admin transaction audit",
        ],
        tags: ["React.js", "Node.js", "TypeScript", "JWT"],
        icon: FaUniversity,
        source_code_link: "https://github.com/itsmeishwar/CampusPay",
    },
    {
        id: "smart-calculator",
        category: "mobile",
        name: "Smart Calculator",
        tagline: "Cross-platform calculator with live exchange rates",
        description:
            "A Flutter calculator with currency exchange, unit conversions, date calculations and live gold and silver rates on Android and Windows.",
        keyFeatures: [
            "Live currency conversion with offline fallback",
            "Live gold and silver rates",
            "Scientific and standard calculation modes",
            "Unit conversion across 12 metrics",
            "Light and dark themes",
        ],
        tags: ["Flutter", "Dart", "Android", "Windows"],
        icon: FaCalculator,
        source_code_link: "https://github.com/itsmeishwar/Smart-calculator-flutter",
    },
];

const ProjectCard = ({ project, index, onSelect }) => {
    const Icon = project.icon;

    return (
        <motion.div
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, delay: index * 0.08 }}
            className="w-full flex"
        >
            <div className="bg-tertiary/90 p-5 rounded-xl border border-black-100 hover:border-[var(--accent-blue)] transition-all duration-300 hover:-translate-y-1 flex flex-col h-full w-full">
                <button
                    type="button"
                    onClick={() => onSelect(project)}
                    aria-label={`View ${project.name} details`}
                    className="relative w-full h-[160px] flex-shrink-0 cursor-pointer overflow-hidden rounded-lg border border-black-100 flex flex-col items-center justify-center gap-3"
                >
                    <Icon size={30} className="text-[var(--accent-blue)]" />
                    <p className="text-white-100 font-bold text-base text-center px-4">
                        {project.name}
                    </p>
                </button>

                <div className="mt-5 flex flex-col flex-1">
                    <button
                        type="button"
                        onClick={() => onSelect(project)}
                        className="text-left text-white-100 font-bold text-[18px] cursor-pointer hover:text-[var(--accent)] transition-colors"
                    >
                        {project.name}
                    </button>
                    <p className="mt-2 text-secondary text-[14px] leading-relaxed">
                        {project.description}
                    </p>

                    <p className="mt-3 text-[12px] font-semibold text-[var(--accent)]">
                        {project.keyFeatures.slice(0, 2).join(" · ")}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                            <span
                                key={tag}
                                className="text-[11px] font-semibold px-2.5 py-1 rounded-md border border-black-100 text-secondary"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    <div className="mt-5 pt-4 border-t border-black-100 flex gap-2">
                        <a
                            href={project.source_code_link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border border-[var(--accent-blue)] text-[var(--accent-blue)] hover:bg-[var(--accent-blue)] hover:text-white text-[12px] font-semibold transition-colors"
                        >
                            <FaGithub size={14} />
                            Code
                        </a>
                        <button
                            onClick={() => onSelect(project)}
                            className="flex-1 py-2.5 px-3 rounded-lg bg-[var(--accent)] text-white hover:bg-[var(--accent-blue)] text-[12px] font-semibold transition-colors cursor-pointer"
                        >
                            Details
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const ProjectModal = ({ project, onClose }) => {
    if (!project) return null;

    return createPortal(
        <AnimatePresence>
            <div
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
                onClick={onClose}
            >
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="relative w-full max-w-2xl bg-primary text-white-100 rounded-xl border border-black-100 my-8 overflow-hidden"
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="p-7 border-b border-black-100 relative">
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 rounded-lg hover:bg-tertiary text-secondary hover:text-white-100 transition-colors cursor-pointer"
                            aria-label="Close modal"
                        >
                            <FaTimes size={16} />
                        </button>
                        <h2 className="text-2xl font-black pr-10">{project.name}</h2>
                        <p className="text-sm text-secondary mt-1">{project.tagline}</p>
                    </div>

                    <div className="p-6 sm:p-7 max-h-[65vh] overflow-y-auto space-y-6">
                        <div>
                            <h3 className="text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                                About
                            </h3>
                            <p className="text-sm text-white-100 leading-relaxed">
                                {project.description}
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xs font-bold uppercase tracking-wider text-secondary mb-3">
                                Features
                            </h3>
                            <ul className="list-disc ml-5 space-y-1.5 text-sm text-secondary">
                                {project.keyFeatures.map((feat, idx) => (
                                    <li key={idx}>{feat}</li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                                Tech used
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {project.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-xs font-semibold px-2.5 py-1 rounded-md border border-black-100 text-secondary"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="pt-4 border-t border-black-100">
                            <a
                                href={project.source_code_link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-lg border border-[var(--accent-blue)] text-[var(--accent-blue)] hover:bg-[var(--accent-blue)] hover:text-white font-bold text-sm transition-colors"
                            >
                                <FaGithub size={16} />
                                View source on GitHub
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>,
        document.body
    );
};

const Works = () => {
    const [activeTab, setActiveTab] = useState("all");
    const [selectedProject, setSelectedProject] = useState(null);

    const filteredProjects = activeTab === "all"
        ? projects
        : projects.filter((p) => p.category === activeTab);

    return (
        <>
            <motion.div variants={textVariant()}>
                <p className={styles.sectionSubText}>Selected work</p>
                <h2 className={styles.sectionHeadText}>Things I have built</h2>
            </motion.div>

            <motion.div
                variants={fadeIn("", "", 0.1, 1)}
                className="mt-8 flex flex-wrap gap-2"
            >
                {categories.map((cat) => (
                    <button
                        key={cat.id}
                        onClick={() => setActiveTab(cat.id)}
                        className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${activeTab === cat.id
                                ? "bg-[var(--accent)] text-white"
                                : "border border-black-100 text-secondary hover:text-white-100"
                            }`}
                    >
                        {cat.label}
                    </button>
                ))}
            </motion.div>

            <motion.div
                layout
                className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch"
            >
                <AnimatePresence>
                    {filteredProjects.map((project, index) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            index={index}
                            onSelect={setSelectedProject}
                        />
                    ))}
                </AnimatePresence>
            </motion.div>

            <ProjectModal
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
            />
        </>
    );
};

export default SectionWrapper(Works, "projects");