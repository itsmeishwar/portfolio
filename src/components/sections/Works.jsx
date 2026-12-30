import React, { useState } from "react";
import Tilt from "react-parallax-tilt";
import { motion, AnimatePresence } from "framer-motion";
import { styles } from "../../styles";
import { SectionWrapper } from "../../hoc";
import { fadeIn, textVariant } from "../../utils/motion";
import { 
    FaGithub, FaExternalLinkAlt, FaHotel, FaBookOpen, 
    FaUniversity, FaCalculator, FaTimes, FaCheckCircle, FaInfoCircle, FaLaptopCode
} from "react-icons/fa";

const categories = [
    { id: "all", label: "All Projects" },
    { id: "fullstack", label: "Full-Stack" },
    { id: "mobile", label: "Mobile / Flutter" },
    { id: "fintech", label: "Fintech & Web" },
];

const projects = [
    {
        id: "hotel-management",
        category: "fullstack",
        name: "Hotel Management System",
        tagline: "Cloud-based multi-property hospitality & booking system",
        description:
            "A comprehensive cloud-based Hotel Management System featuring guest CRM, real-time room booking, housekeeping coordination, billing & finance, AI-powered demand forecasting, and multi-property support.",
        longDescription:
            "This enterprise-grade Hotel PMS streamlines day-to-day hospitality operations. It combines live socket-driven room inventory with automated invoicing, guest profile history, staff task delegation, and analytical dashboards for property managers.",
        keyFeatures: [
            "Real-time room availability & booking engine with Socket.IO",
            "Housekeeping & staff maintenance dispatch workflow",
            "Automated billing, taxes, invoicing, and POS integration",
            "Guest CRM with stay history & customer preference tracking",
            "Role-based access control (Admin, Receptionist, Manager)",
        ],
        tags: [
            { name: "Node.js", color: "from-green-500 to-emerald-600" },
            { name: "Express", color: "from-gray-500 to-gray-700" },
            { name: "PostgreSQL", color: "from-blue-500 to-blue-700" },
            { name: "Socket.IO", color: "from-yellow-500 to-orange-500" },
        ],
        gradient: "from-blue-700 via-indigo-700 to-blue-900",
        icon: FaHotel,
        source_code_link: "https://github.com/itsmeishwar/hotel-management-system",
        live_demo_link: null,
    },
    {
        id: "studymate",
        category: "mobile",
        name: "StudyMate",
        tagline: "Interactive learning companion with OCR question solver",
        description:
            "A cross-platform Flutter mobile app that helps students study through interactive MCQ quizzes, organized subject notes, an OCR-powered question solver, and detailed progress analytics.",
        longDescription:
            "StudyMate is built to revolutionize exam prep and self-paced learning for students. Users can snap a picture of questions to instantly parse text using Google ML Kit, take timed quizzes with instant feedback, and track learning velocity over time.",
        keyFeatures: [
            "OCR camera scanning to extract question text via ML Kit",
            "Interactive MCQ quizzes with randomized question pools",
            "Categorized downloadable study notes & PDF reader",
            "Firebase authentication and real-time cloud data sync",
            "Visual analytics dashboard tracking accuracy & study streaks",
        ],
        tags: [
            { name: "Flutter", color: "from-sky-500 to-cyan-600" },
            { name: "Dart", color: "from-blue-400 to-blue-600" },
            { name: "Firebase", color: "from-orange-500 to-amber-600" },
            { name: "ML Kit", color: "from-purple-500 to-violet-600" },
        ],
        gradient: "from-sky-600 via-cyan-600 to-teal-700",
        icon: FaBookOpen,
        source_code_link: "https://github.com/itsmeishwar/StudyMate",
        live_demo_link: null,
    },
    {
        id: "campuspay",
        category: "fintech",
        name: "CampusPay",
        tagline: "Cashless campus digital payment & student wallet ecosystem",
        description:
            "A digital payment and financial management system for college campuses — enabling students, vendors, and admins to perform secure, cashless QR-based transactions within the campus ecosystem.",
        longDescription:
            "CampusPay replaces physical cash lines at cafeterias, bookstores, and college event booths with secure QR transactions. It provides students with instant digital passbooks, vendors with instant merchant settlement, and college admins with audit logs.",
        keyFeatures: [
            "Instant dynamic QR code payment scanning",
            "Student digital wallet top-up and balance ledger",
            "Vendor merchant portal with daily transaction reports",
            "JWT tokenized session security and fraud prevention",
            "Admin financial analytics and campus-wide transaction audit",
        ],
        tags: [
            { name: "React.js", color: "from-blue-500 to-blue-600" },
            { name: "Node.js", color: "from-green-500 to-emerald-600" },
            { name: "TypeScript", color: "from-blue-600 to-indigo-600" },
            { name: "JWT", color: "from-pink-500 to-rose-600" },
        ],
        gradient: "from-violet-700 via-purple-700 to-fuchsia-800",
        icon: FaUniversity,
        source_code_link: "https://github.com/itsmeishwar/CampusPay",
        live_demo_link: null,
    },
    {
        id: "smart-calculator",
        category: "mobile",
        name: "Smart Calculator",
        tagline: "Multi-utility cross-platform calculator with live exchange rates",
        description:
            "A feature-rich cross-platform Flutter calculator with currency exchange, unit conversions, date calculations, and live gold & silver rates — available on Android and Windows.",
        longDescription:
            "More than a standard arithmetic calculator: Smart Calculator provides real-time financial tools, currency conversion rates updated over REST APIs, comprehensive unit converters (length, weight, volume, speed), and date difference calculators in a polished Flutter UI.",
        keyFeatures: [
            "Live currency exchange conversion with offline fallback caching",
            "Live gold & silver precious metal pricing ticker",
            "Scientific & standard calculation modes with calculation history",
            "Comprehensive unit conversion across 12 physical metrics",
            "Fluid animations and adaptive dark/light design system",
        ],
        tags: [
            { name: "Flutter", color: "from-sky-500 to-cyan-600" },
            { name: "Dart", color: "from-blue-400 to-blue-600" },
            { name: "Android", color: "from-green-500 to-emerald-600" },
            { name: "Windows", color: "from-indigo-500 to-violet-600" },
        ],
        gradient: "from-emerald-600 via-teal-600 to-cyan-700",
        icon: FaCalculator,
        source_code_link: "https://github.com/itsmeishwar/Smart-calculator-flutter",
        live_demo_link: null,
    },
];

const ProjectCard = ({ project, index, onSelect }) => {
    const Icon = project.icon;

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="w-full flex"
        >
            <Tilt
                options={{ max: 15, scale: 1.02, speed: 400 }}
                className="bg-white dark:bg-tertiary p-5 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col h-full w-full border border-gray-200 dark:border-gray-800 hover:border-violet-500/40 group"
            >
                {/* Banner */}
                <div 
                    onClick={() => onSelect(project)}
                    className="relative w-full h-[180px] flex-shrink-0 cursor-pointer overflow-hidden rounded-xl"
                >
                    <div className={`w-full h-full bg-gradient-to-br ${project.gradient} flex flex-col items-center justify-center gap-3 transition-transform duration-500 group-hover:scale-105`}>
                        <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-white/10" />
                        <div className="absolute -bottom-8 -left-8 w-36 h-36 rounded-full bg-white/10" />
                        <div className="relative z-10 bg-white/20 backdrop-blur-sm rounded-2xl p-4 shadow-lg group-hover:scale-110 transition-transform">
                            <Icon size={36} className="text-white drop-shadow" />
                        </div>
                        <p className="relative z-10 text-white font-bold text-lg text-center px-4 drop-shadow-lg leading-tight">
                            {project.name}
                        </p>
                    </div>

                    {/* Quick View Badge */}
                    <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                        <FaInfoCircle size={10} /> Details
                    </div>
                </div>

                {/* Content */}
                <div className="mt-5 flex flex-col flex-1">
                    <h3 
                        onClick={() => onSelect(project)}
                        className="text-gray-900 dark:text-white font-bold text-[20px] cursor-pointer hover:text-violet-500 dark:hover:text-violet-400 transition-colors"
                    >
                        {project.name}
                    </h3>
                    <p className="mt-2 text-secondary text-[13px] leading-relaxed flex-1">
                        {project.description}
                    </p>

                    {/* Tags */}
                    <div className="mt-4 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                            <span
                                key={`${project.name}-${tag.name}`}
                                className={`text-[11px] font-semibold px-3 py-1 rounded-full bg-gradient-to-r ${tag.color} text-white shadow-sm`}
                            >
                                #{tag.name}
                            </span>
                        ))}
                    </div>

                    {/* Bottom Action Buttons */}
                    <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-800 flex gap-2">
                        <button
                            onClick={() => window.open(project.source_code_link, "_blank")}
                            className="flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-gray-900 dark:bg-gray-800 hover:bg-black dark:hover:bg-gray-700 text-white text-[12px] font-semibold transition-all shadow hover:shadow-md cursor-pointer"
                        >
                            <FaGithub size={14} />
                            Code
                        </button>
                        <button
                            onClick={() => onSelect(project)}
                            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white text-[12px] font-semibold transition-all shadow hover:shadow-violet-500/30 cursor-pointer"
                        >
                            <FaInfoCircle size={12} />
                            Case Study
                        </button>
                    </div>
                </div>
            </Tilt>
        </motion.div>
    );
};

const ProjectModal = ({ project, onClose }) => {
    if (!project) return null;
    const Icon = project.icon;

    return (
        <AnimatePresence>
            <div 
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto"
                onClick={onClose}
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    transition={{ duration: 0.25 }}
                    className="relative w-full max-w-3xl bg-white dark:bg-[#151030] text-gray-900 dark:text-gray-100 rounded-2xl shadow-2xl border border-gray-200 dark:border-violet-500/20 my-8 overflow-hidden"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Header Banner */}
                    <div className={`p-8 bg-gradient-to-r ${project.gradient} text-white relative`}>
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 rounded-full bg-black/30 hover:bg-black/50 text-white transition-colors cursor-pointer"
                            aria-label="Close modal"
                        >
                            <FaTimes size={16} />
                        </button>

                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                                <Icon size={32} className="text-white" />
                            </div>
                            <div>
                                <span className="text-xs uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-white/20 text-white inline-block mb-1">
                                    Project Case Study
                                </span>
                                <h2 className="text-2xl sm:text-3xl font-black text-white">{project.name}</h2>
                                <p className="text-xs sm:text-sm text-white/80 font-medium">{project.tagline}</p>
                            </div>
                        </div>
                    </div>

                    {/* Modal Content */}
                    <div className="p-6 sm:p-8 max-h-[70vh] overflow-y-auto space-y-6">
                        {/* Overview */}
                        <div>
                            <h3 className="text-sm font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400 mb-2">
                                Overview & Objectives
                            </h3>
                            <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                                {project.longDescription}
                            </p>
                        </div>

                        {/* Key Features */}
                        <div>
                            <h3 className="text-sm font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400 mb-3">
                                Key Features & Functionalities
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                {project.keyFeatures.map((feat, idx) => (
                                    <div 
                                        key={idx} 
                                        className="flex items-start gap-2.5 p-3 rounded-xl bg-gray-50 dark:bg-[#100d25] border border-gray-200 dark:border-gray-800"
                                    >
                                        <FaCheckCircle className="text-emerald-500 mt-0.5 flex-shrink-0" size={14} />
                                        <span className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 leading-snug">
                                            {feat}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Tech Stack */}
                        <div>
                            <h3 className="text-sm font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400 mb-2">
                                Technologies Used
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {project.tags.map((tag) => (
                                    <span
                                        key={tag.name}
                                        className={`text-xs font-semibold px-3 py-1 rounded-full bg-gradient-to-r ${tag.color} text-white shadow-sm`}
                                    >
                                        #{tag.name}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* CTA Footer inside Modal */}
                        <div className="pt-4 border-t border-gray-200 dark:border-gray-800 flex flex-wrap gap-3">
                            <a
                                href={project.source_code_link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-gray-900 dark:bg-gray-800 hover:bg-black dark:hover:bg-gray-700 text-white font-bold text-sm shadow-md transition-all"
                            >
                                <FaGithub size={16} />
                                View Source Code on GitHub
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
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
                <p className={styles.sectionSubText}>Portfolio Showcase</p>
                <h2 className={styles.sectionHeadText}>Featured Projects.</h2>
            </motion.div>

            <div className='w-full flex'>
                <motion.p
                    variants={fadeIn("", "", 0.1, 1)}
                    className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'
                >
                    A collection of real-world software applications, mobile systems, and UI/UX solutions. Each project demonstrates my technical capability to solve real-world problems from conceptual wireframes to high-performance production code.
                </motion.p>
            </div>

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

            {/* Projects Grid */}
            <motion.div 
                layout
                className='mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 items-stretch'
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

            {/* Modal */}
            <ProjectModal 
                project={selectedProject} 
                onClose={() => setSelectedProject(null)} 
            />
        </>
    );
};

export default SectionWrapper(Works, "projects");
