import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FaGithub, FaTimes } from "react-icons/fa";

import { SectionWrapper } from "../../hoc";
import { brandIcons } from "../../data/brandIcons";
import SectionHeading from "../ui/SectionHeading";
import ProjectArtwork from "./ProjectArtwork";

const categories = [
    { id: "all", label: "All work" },
    { id: "web", label: "Web" },
    { id: "mobile", label: "Mobile" },
];

const projects = [
    {
        id: "hotel-management",
        category: "web",
        name: "Hotel Management System",
        tagline: "Cloud-based multi-property booking system",
        photo: {
            src: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1600&q=85",
            alt: "A bright hotel bedroom with white linens and bedside lamps",
        },
        description:
            "A hotel operations platform for guest management, real-time room booking, housekeeping, billing, and multiple properties.",
        keyFeatures: [
            "Real-time room availability and booking with Socket.IO",
            "Housekeeping and staff maintenance workflow",
            "Automated billing, invoicing, and POS integration",
            "Guest CRM with stay history",
            "Role-based access control",
        ],
        tags: ["Node.js", "Express", "PostgreSQL", "Socket.IO"],
        source_code_link: "https://github.com/itsmeishwar/hotel-management-system",
    },
    {
        id: "studymate",
        category: "mobile",
        name: "StudyMate",
        tagline: "A focused companion for everyday learning",
        photo: {
            src: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1600&q=85",
            alt: "A person sketching and writing at a desk",
        },
        description:
            "A Flutter app for students with MCQ quizzes, subject notes, an OCR question solver, and progress tracking.",
        keyFeatures: [
            "OCR camera scanning to extract question text",
            "Interactive MCQ quizzes with randomized pools",
            "Categorized study notes and PDF reader",
            "Firebase authentication and cloud sync",
            "Analytics for accuracy and study streaks",
        ],
        tags: ["Flutter", "Dart", "Firebase", "ML Kit"],
        source_code_link: "https://github.com/itsmeishwar/StudyMate",
    },
    {
        id: "campuspay",
        category: "web",
        name: "CampusPay",
        tagline: "Cashless payments for campus communities",
        photo: {
            src: "https://images.unsplash.com/photo-1595079676339-1534801ad6cf?auto=format&fit=crop&w=1600&q=85",
            alt: "A smartphone displaying a QR code for mobile payment",
        },
        description:
            "A digital payment system for campuses, connecting students, vendors, and administrators through QR-based transactions.",
        keyFeatures: [
            "Dynamic QR code payment scanning",
            "Student wallet top-up and balance ledger",
            "Vendor portal with daily transaction reports",
            "JWT session security",
            "Admin transaction audit",
        ],
        tags: ["React.js", "Node.js", "TypeScript", "JWT"],
        source_code_link: "https://github.com/itsmeishwar/CampusPay",
    },
    {
        id: "smart-calculator",
        category: "mobile",
        name: "Smart Calculator",
        tagline: "Everyday calculations, all in one place",
        photo: {
            src: "https://images.unsplash.com/photo-1709880945165-d2208c6ad2ec?auto=format&fit=crop&w=1600&q=85",
            alt: "A calculator beside a laptop on a desk",
        },
        description:
            "A Flutter calculator for currency exchange, unit conversions, date calculations, and live gold and silver rates on Android and Windows.",
        keyFeatures: [
            "Live currency conversion with offline fallback",
            "Live gold and silver rates",
            "Scientific and standard calculation modes",
            "Unit conversion across 12 metrics",
            "Light and dark themes",
        ],
        tags: ["Flutter", "Dart", "Android", "Windows"],
        source_code_link: "https://github.com/itsmeishwar/Smart-calculator-flutter",
    },
];

const ProjectCard = ({ project, index, onSelect }) => (
    <motion.article
        layout
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 14 }}
        transition={{ duration: 0.3, delay: index * 0.05 }}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--black-100)] bg-tertiary/90 transition-shadow hover:shadow-[0_18px_50px_-30px_rgba(32,42,36,0.4)]"
    >
        <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`View ${project.name} details`}
            className="w-full cursor-pointer text-left"
        >
            <ProjectArtwork project={project} />
        </button>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
                {project.tagline}
            </p>
            <button
                type="button"
                onClick={() => onSelect(project)}
                className="mt-2 text-left font-display text-2xl leading-tight text-white-100 transition-colors hover:text-[var(--accent)]"
            >
                {project.name}
            </button>
            <p className="mt-3 flex-1 text-sm leading-7 text-secondary">
                {project.description}
            </p>

            <ul className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => {
                    const BrandIcon = brandIcons[tag]?.Icon;
                    return (
                        <li
                            key={tag}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--black-200)] px-2.5 py-1.5 text-xs font-medium text-secondary"
                        >
                            {BrandIcon && (
                                <BrandIcon
                                    aria-hidden="true"
                                    style={{ color: brandIcons[tag].color }}
                                />
                            )}
                            {tag}
                        </li>
                    );
                })}
            </ul>

            <div className="mt-6 flex items-center justify-between border-t border-[var(--black-100)] pt-4">
                <a
                    href={project.source_code_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[var(--accent)] transition-colors hover:text-[var(--accent-coral)]"
                >
                    <FaGithub size={14} />
                    Source
                </a>
                <button
                    type="button"
                    onClick={() => onSelect(project)}
                    className="text-sm font-semibold text-secondary underline decoration-[var(--black-100)] underline-offset-4 transition-colors hover:text-white-100"
                >
                    Project details
                </button>
            </div>
        </div>
    </motion.article>
);

const ProjectModal = ({ project, onClose }) => {
    useEffect(() => {
        if (!project) return undefined;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") onClose();
        };

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [project, onClose]);

    if (!project) return null;

    return createPortal(
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#17211c]/75 p-4 backdrop-blur-sm"
            >
                <motion.div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="project-dialog-title"
                    initial={{ opacity: 0, y: 16, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 12, scale: 0.98 }}
                    onClick={(event) => event.stopPropagation()}
                    className="my-8 max-h-[88vh] w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--black-100)] bg-tertiary text-white-100 shadow-2xl"
                >
                    <div className="flex items-start justify-between gap-5 border-b border-[var(--black-100)] p-6 sm:p-8">
                        <div>
                            <p className="section-kicker">{project.tagline}</p>
                            <h2 id="project-dialog-title" className="mt-2 font-display text-3xl leading-tight">
                                {project.name}
                            </h2>
                        </div>
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-full border border-[var(--black-100)] p-2.5 text-secondary transition-colors hover:text-white-100"
                            aria-label="Close project details"
                        >
                            <FaTimes size={15} />
                        </button>
                    </div>

                    <div className="max-h-[calc(88vh-7rem)] space-y-7 overflow-y-auto p-6 sm:p-8">
                        <p className="text-sm leading-7 text-secondary">{project.description}</p>
                        <div>
                            <h3 className="text-sm font-bold text-white-100">Highlights</h3>
                            <ul className="mt-3 space-y-2.5">
                                {project.keyFeatures.map((feature) => (
                                    <li key={feature} className="flex gap-3 text-sm leading-6 text-secondary">
                                        <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-coral)]" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-white-100">Built with</h3>
                            <ul className="mt-3 flex flex-wrap gap-2">
                                {project.tags.map((tag) => (
                                    <li key={tag} className="rounded-full bg-[var(--black-200)] px-3 py-1.5 text-xs font-medium text-secondary">
                                        {tag}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <a
                            href={project.source_code_link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[var(--accent-blue)]"
                        >
                            <FaGithub size={15} />
                            View source
                        </a>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>,
        document.body
    );
};

const Works = () => {
    const [activeCategory, setActiveCategory] = useState("all");
    const [selectedProject, setSelectedProject] = useState(null);
    const filteredProjects = activeCategory === "all"
        ? projects
        : projects.filter((project) => project.category === activeCategory);

    return (
        <>
            <SectionHeading
                eyebrow="Selected work"
                title="A few things I’ve helped bring to life."
                description="Digital products shaped around real tasks, from campus payments to day-to-day hotel operations."
            />

            <div className="mt-8 flex flex-wrap gap-2" aria-label="Filter projects">
                {categories.map((category) => (
                    <button
                        key={category.id}
                        type="button"
                        onClick={() => setActiveCategory(category.id)}
                        aria-pressed={activeCategory === category.id}
                        className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                            activeCategory === category.id
                                ? "bg-[var(--accent)] text-white"
                                : "border border-[var(--black-100)] text-secondary hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        }`}
                    >
                        {category.label}
                    </button>
                ))}
            </div>

            <motion.div
                layout
                className="mt-6 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
                <AnimatePresence mode="popLayout">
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
