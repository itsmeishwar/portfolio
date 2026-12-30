import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaDownload, FaPrint, FaEnvelope, FaPhone, FaMapMarkerAlt, FaExternalLinkAlt, FaGithub, FaLinkedin } from "react-icons/fa";

const ResumeModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    const handlePrint = () => {
        window.print();
    };

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    transition={{ duration: 0.3 }}
                    className="relative w-full max-w-4xl bg-white dark:bg-[#110d29] text-gray-900 dark:text-gray-100 rounded-2xl shadow-2xl border border-gray-200 dark:border-violet-500/20 my-8 overflow-hidden"
                >
                    {/* Header Bar */}
                    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-[#151030]/80">
                        <div className="flex items-center gap-3">
                            <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span>
                            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                                Curriculum Vitae — Ishwar Awasthi
                            </h2>
                        </div>
                        <div className="flex items-center gap-3">
                            <button
                                onClick={handlePrint}
                                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-xs font-semibold transition-colors"
                                title="Print Resume"
                            >
                                <FaPrint size={12} />
                                <span className="hidden sm:inline">Print</span>
                            </button>
                            <a
                                href="mailto:ishwarawasthi3@gmail.com?subject=Job%20Opportunity%20/%20Project%20Inquiry"
                                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs font-semibold shadow hover:shadow-lg transition-all"
                            >
                                <FaEnvelope size={12} />
                                <span className="hidden sm:inline">Hire Me</span>
                            </a>
                            <button
                                onClick={onClose}
                                className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"
                                aria-label="Close modal"
                            >
                                <FaTimes size={18} />
                            </button>
                        </div>
                    </div>

                    {/* Resume Body */}
                    <div className="p-6 sm:p-10 max-h-[75vh] overflow-y-auto space-y-8 print:max-h-none print:overflow-visible">
                        {/* Header Bio */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-gray-200 dark:border-gray-800">
                            <div>
                                <h1 className="text-3xl font-black bg-gradient-to-r from-violet-600 to-indigo-500 bg-clip-text text-transparent">
                                    Ishwar Awasthi
                                </h1>
                                <p className="text-base font-semibold text-gray-700 dark:text-gray-300 mt-1">
                                    UI/UX Designer & Front-End Developer
                                </p>
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                                <div className="flex items-center gap-2">
                                    <FaEnvelope className="text-violet-500" size={13} />
                                    <span>ishwarawasthi3@gmail.com</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <FaPhone className="text-violet-500" size={13} />
                                    <span>+977 9865617693</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <FaMapMarkerAlt className="text-violet-500" size={13} />
                                    <span>Kathmandu, Nepal</span>
                                </div>
                            </div>
                        </div>

                        {/* Professional Summary */}
                        <div>
                            <h3 className="text-sm font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400 mb-2">
                                Professional Summary
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                                Creative and detail-oriented UI/UX Designer & Front-End Developer with hands-on experience in Figma, React.js, JavaScript, HTML5, CSS3, and Flutter. Passionate about turning complex business requirements into intuitive, aesthetically stunning, and responsive digital products. Strong focus on design systems, component architecture, and high performance.
                            </p>
                        </div>

                        {/* Core Competencies / Skills */}
                        <div>
                            <h3 className="text-sm font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400 mb-3">
                                Skills & Technologies
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                                <div className="p-3 rounded-lg bg-gray-50 dark:bg-[#151030] border border-gray-200 dark:border-gray-800">
                                    <p className="text-xs font-bold text-gray-900 dark:text-white mb-1">UI/UX Design</p>
                                    <p className="text-xs text-gray-600 dark:text-gray-400">Figma, Wireframing, Prototyping, Design Systems, User Research</p>
                                </div>
                                <div className="p-3 rounded-lg bg-gray-50 dark:bg-[#151030] border border-gray-200 dark:border-gray-800">
                                    <p className="text-xs font-bold text-gray-900 dark:text-white mb-1">Frontend Engineering</p>
                                    <p className="text-xs text-gray-600 dark:text-gray-400">React.js, Next.js, JavaScript (ES6+), TypeScript, Tailwind CSS, HTML5/CSS3</p>
                                </div>
                                <div className="p-3 rounded-lg bg-gray-50 dark:bg-[#151030] border border-gray-200 dark:border-gray-800">
                                    <p className="text-xs font-bold text-gray-900 dark:text-white mb-1">Backend & Mobile</p>
                                    <p className="text-xs text-gray-600 dark:text-gray-400">Node.js, Express, PostgreSQL, Flutter, Dart, Firebase, REST APIs</p>
                                </div>
                            </div>
                        </div>

                        {/* Experience */}
                        <div>
                            <h3 className="text-sm font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400 mb-4">
                                Work Experience
                            </h3>
                            <div className="space-y-4">
                                <div className="border-l-2 border-violet-500 pl-4 space-y-1">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                                        <h4 className="font-bold text-gray-900 dark:text-white text-sm">UI/UX Designer</h4>
                                        <span className="text-xs text-violet-600 dark:text-violet-400 font-semibold">May 2026 – Present</span>
                                    </div>
                                    <p className="text-xs font-semibold text-gray-600 dark:text-gray-400">Samasta Groups Pvt. Ltd</p>
                                    <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                                        • Design and maintain UI/UX workflows, wireframes, and high-fidelity prototypes in Figma.<br/>
                                        • Collaborate with cross-functional development teams to deliver responsive and user-friendly interfaces.
                                    </p>
                                </div>

                                <div className="border-l-2 border-sky-500 pl-4 space-y-1">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                                        <h4 className="font-bold text-gray-900 dark:text-white text-sm">UI/UX Designer</h4>
                                        <span className="text-xs text-sky-600 dark:text-sky-400 font-semibold">Nov 2025 – Feb 2026</span>
                                    </div>
                                    <p className="text-xs font-semibold text-gray-600 dark:text-gray-400">Frontbase INC, Kathmandu</p>
                                    <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                                        • Crafted interactive prototypes and human-centered digital experiences for web & mobile apps.<br/>
                                        • Applied React.js frontend knowledge for seamless design-to-code implementation.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Projects */}
                        <div>
                            <h3 className="text-sm font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400 mb-3">
                                Key Projects
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div className="p-3 rounded-lg bg-gray-50 dark:bg-[#151030] border border-gray-200 dark:border-gray-800">
                                    <p className="text-xs font-bold text-gray-900 dark:text-white">Hotel Management System</p>
                                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Cloud PMS with real-time room booking, guest CRM, and automated billing (Node.js, PostgreSQL, Socket.IO).</p>
                                </div>
                                <div className="p-3 rounded-lg bg-gray-50 dark:bg-[#151030] border border-gray-200 dark:border-gray-800">
                                    <p className="text-xs font-bold text-gray-900 dark:text-white">StudyMate (Mobile App)</p>
                                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Cross-platform study companion with OCR question solver and quiz modules (Flutter, Firebase, ML Kit).</p>
                                </div>
                                <div className="p-3 rounded-lg bg-gray-50 dark:bg-[#151030] border border-gray-200 dark:border-gray-800">
                                    <p className="text-xs font-bold text-gray-900 dark:text-white">CampusPay</p>
                                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Cashless campus digital payment portal with QR verification (React.js, Node.js, JWT).</p>
                                </div>
                                <div className="p-3 rounded-lg bg-gray-50 dark:bg-[#151030] border border-gray-200 dark:border-gray-800">
                                    <p className="text-xs font-bold text-gray-900 dark:text-white">Smart Calculator</p>
                                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Utility calculator with live currency, gold/silver rates, and unit converter (Flutter, Dart).</p>
                                </div>
                            </div>
                        </div>

                        {/* Certifications */}
                        <div>
                            <h3 className="text-sm font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400 mb-2">
                                Certifications & Workshops
                            </h3>
                            <ul className="text-xs text-gray-600 dark:text-gray-300 space-y-1.5 list-disc ml-4">
                                <li><strong>AWS Cloud Practitioner / Fundamentals Workshop</strong> — Amazon Web Services</li>
                                <li><strong>Git & GitHub Workshop</strong> — BCA Club of Etech Spark & ACEM</li>
                                <li><strong>Diploma in Office Management</strong> — Kirtipur Valley Institute</li>
                            </ul>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default ResumeModal;
