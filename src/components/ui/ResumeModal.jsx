import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaPrint, FaEnvelope, FaPhone, FaMapMarkerAlt, FaDownload } from "react-icons/fa";

const ResumeModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 overflow-y-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="relative w-full max-w-4xl bg-primary text-white-100 rounded-xl border border-black-100 my-8 overflow-hidden"
                >
                    {/* Header Bar */}
                    <div className="flex items-center justify-between px-6 py-4 border-b border-black-100">
                        <h2 className="text-lg font-bold text-white-100">
                            CV — Ishwar Awasthi
                        </h2>
                        <div className="flex items-center gap-3">
                            <a
                                href="/resource/Ishwar_Awasthi_CV.pdf"
                                download="Ishwar_Awasthi_CV.pdf"
                                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white-100 text-primary text-xs font-semibold transition-opacity hover:opacity-80"
                            >
                                <FaDownload size={12} />
                                <span className="hidden sm:inline">Download PDF</span>
                            </a>
                            <button
                                onClick={() => window.print()}
                                className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-black-100 hover:border-white-100 text-xs font-semibold transition-colors cursor-pointer"
                                title="Print Resume"
                            >
                                <FaPrint size={12} />
                                <span className="hidden sm:inline">Print</span>
                            </button>
                            <a
                                href="mailto:ishwarawasthi3@gmail.com?subject=Job%20Opportunity%20/%20Project%20Inquiry"
                                className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-black-100 hover:border-white-100 text-xs font-semibold transition-colors"
                            >
                                <FaEnvelope size={12} />
                                <span className="hidden sm:inline">Email</span>
                            </a>
                            <button
                                onClick={onClose}
                                className="p-2 rounded-full hover:bg-tertiary text-secondary hover:text-white-100 transition-colors cursor-pointer"
                                aria-label="Close modal"
                            >
                                <FaTimes size={18} />
                            </button>
                        </div>
                    </div>

                    {/* Resume Body */}
                    <div className="p-6 sm:p-10 max-h-[75vh] overflow-y-auto space-y-8 print:max-h-none print:overflow-visible">
                        {/* Header Bio */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-black-100">
                            <div>
                                <h1 className="text-3xl font-black text-white-100">Ishwar Awasthi</h1>
                                <p className="text-base font-semibold text-secondary mt-1">
                                    UI/UX Designer &amp; Front-End Developer
                                </p>
                            </div>
                            <div className="text-sm text-secondary space-y-1">
                                <div className="flex items-center gap-2">
                                    <FaEnvelope size={13} />
                                    <span>ishwarawasthi3@gmail.com</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <FaPhone size={13} />
                                    <span>+977 9865617693</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <FaMapMarkerAlt size={13} />
                                    <span>Kathmandu, Nepal</span>
                                </div>
                            </div>
                        </div>

                        {/* Summary */}
                        <div>
                            <h3 className="text-sm font-bold uppercase tracking-wider text-secondary mb-2">
                                Summary
                            </h3>
                            <p className="text-sm text-secondary leading-relaxed">
                                UI/UX Designer and Front-End Developer experienced in Figma, React.js,
                                JavaScript, HTML5, CSS3 and Flutter. I turn requirements into responsive,
                                user-centered interfaces and build them with clean, reusable components.
                            </p>
                        </div>

                        {/* Skills */}
                        <div>
                            <h3 className="text-sm font-bold uppercase tracking-wider text-secondary mb-3">
                                Skills
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                <div className="p-3 rounded-lg bg-tertiary border border-black-100">
                                    <p className="text-xs font-bold text-white-100 mb-1">UI/UX Design</p>
                                    <p className="text-xs text-secondary">Figma, wireframing, prototyping, design systems, user research</p>
                                </div>
                                <div className="p-3 rounded-lg bg-tertiary border border-black-100">
                                    <p className="text-xs font-bold text-white-100 mb-1">Frontend</p>
                                    <p className="text-xs text-secondary">React.js, Next.js, JavaScript, TypeScript, Tailwind CSS, HTML5/CSS3</p>
                                </div>
                                <div className="p-3 rounded-lg bg-tertiary border border-black-100">
                                    <p className="text-xs font-bold text-white-100 mb-1">Backend &amp; Mobile</p>
                                    <p className="text-xs text-secondary">Node.js, Express, PostgreSQL, Flutter, Dart, Firebase, REST APIs</p>
                                </div>
                            </div>
                        </div>

                        {/* Experience */}
                        <div>
                            <h3 className="text-sm font-bold uppercase tracking-wider text-secondary mb-4">
                                Experience
                            </h3>
                            <div className="space-y-4">
                                <div className="border-l-2 border-white-100 pl-4 space-y-1">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                                        <h4 className="font-bold text-white-100 text-sm">UI/UX Designer</h4>
                                        <span className="text-xs text-secondary font-semibold">May 2026 – Present</span>
                                    </div>
                                    <p className="text-xs font-semibold text-secondary">Samasta Groups Pvt. Ltd</p>
                                    <p className="text-xs text-secondary leading-relaxed">
                                        Design and maintain UI/UX workflows, wireframes and high-fidelity prototypes in Figma.<br />
                                        Collaborate with development teams to deliver responsive interfaces.
                                    </p>
                                </div>

                                <div className="border-l-2 border-black-100 pl-4 space-y-1">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                                        <h4 className="font-bold text-white-100 text-sm">UI/UX Designer</h4>
                                        <span className="text-xs text-secondary font-semibold">Nov 2025 – Feb 2026</span>
                                    </div>
                                    <p className="text-xs font-semibold text-secondary">Frontbase INC, Kathmandu</p>
                                    <p className="text-xs text-secondary leading-relaxed">
                                        Designed user-centered interfaces and prototypes for web and mobile apps.<br />
                                        Supported front-end development with React.js.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Projects */}
                        <div>
                            <h3 className="text-sm font-bold uppercase tracking-wider text-secondary mb-3">
                                Projects
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div className="p-3 rounded-lg bg-tertiary border border-black-100">
                                    <p className="text-xs font-bold text-white-100">Hotel Management System</p>
                                    <p className="text-xs text-secondary mt-1">Cloud PMS with room booking, guest CRM and billing (Node.js, PostgreSQL, Socket.IO).</p>
                                </div>
                                <div className="p-3 rounded-lg bg-tertiary border border-black-100">
                                    <p className="text-xs font-bold text-white-100">StudyMate</p>
                                    <p className="text-xs text-secondary mt-1">Study companion with OCR question solver and quizzes (Flutter, Firebase, ML Kit).</p>
                                </div>
                                <div className="p-3 rounded-lg bg-tertiary border border-black-100">
                                    <p className="text-xs font-bold text-white-100">CampusPay</p>
                                    <p className="text-xs text-secondary mt-1">Cashless campus payment portal with QR payments (React.js, Node.js, JWT).</p>
                                </div>
                                <div className="p-3 rounded-lg bg-tertiary border border-black-100">
                                    <p className="text-xs font-bold text-white-100">Smart Calculator</p>
                                    <p className="text-xs text-secondary mt-1">Calculator with live currency, gold and silver rates, and unit converter (Flutter).</p>
                                </div>
                            </div>
                        </div>

                        {/* Certifications */}
                        <div>
                            <h3 className="text-sm font-bold uppercase tracking-wider text-secondary mb-2">
                                Certifications
                            </h3>
                            <ul className="text-xs text-secondary space-y-1.5 list-disc ml-4">
                                <li><strong className="text-white-100">AWS Cloud Fundamentals Workshop</strong> — Amazon Web Services</li>
                                <li><strong className="text-white-100">Git &amp; GitHub Workshop</strong> — BCES &amp; ACEM</li>
                                <li><strong className="text-white-100">Diploma in Office Management</strong> — Kirtipur Valley Institute</li>
                            </ul>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default ResumeModal;