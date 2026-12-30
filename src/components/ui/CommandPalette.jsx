import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { 
    FaSearch, FaTimes, FaHome, FaUser, FaCode, FaBriefcase, 
    FaFolderOpen, FaCertificate, FaNewspaper, FaEnvelope, 
    FaFileAlt, FaSun, FaMoon, FaGithub, FaLinkedin, FaCopy
} from "react-icons/fa";
import { useToast } from "./Toast";

const CommandPalette = ({ isOpen, onClose, onOpenResume }) => {
    const [query, setQuery] = useState("");
    const [selectedIndex, setSelectedIndex] = useState(0);
    const inputRef = useRef(null);
    const navigate = useNavigate();
    const { success } = useToast();

    const isDark = typeof document !== "undefined" && document.documentElement.classList.contains("dark");

    const commands = [
        // Navigation items
        {
            id: "nav-home",
            title: "Home / Hero",
            subtitle: "Jump to the top of the portfolio",
            icon: FaHome,
            category: "Navigation",
            action: () => {
                navigate("/");
                window.scrollTo({ top: 0, behavior: "smooth" });
                onClose();
            },
        },
        {
            id: "nav-about",
            title: "About Me",
            subtitle: "Learn more about my background and experience",
            icon: FaUser,
            category: "Navigation",
            action: () => {
                navigate("/");
                setTimeout(() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }), 100);
                onClose();
            },
        },
        {
            id: "nav-skills",
            title: "Skills & Tech Stack",
            subtitle: "Explore technologies, tools, and design capabilities",
            icon: FaCode,
            category: "Navigation",
            action: () => {
                navigate("/");
                setTimeout(() => document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" }), 100);
                onClose();
            },
        },
        {
            id: "nav-work",
            title: "Work Experience",
            subtitle: "View companies and career history",
            icon: FaBriefcase,
            category: "Navigation",
            action: () => {
                navigate("/");
                setTimeout(() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" }), 100);
                onClose();
            },
        },
        {
            id: "nav-projects",
            title: "Projects & Works",
            subtitle: "Explore software apps, case studies, and code repositories",
            icon: FaFolderOpen,
            category: "Navigation",
            action: () => {
                navigate("/");
                setTimeout(() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }), 100);
                onClose();
            },
        },
        {
            id: "nav-certificates",
            title: "Trainings & Certificates",
            subtitle: "View certified credentials, AWS, and workshops",
            icon: FaCertificate,
            category: "Navigation",
            action: () => {
                navigate("/");
                setTimeout(() => document.getElementById("certificates")?.scrollIntoView({ behavior: "smooth" }), 100);
                onClose();
            },
        },
        {
            id: "nav-blog",
            title: "Blog & Articles",
            subtitle: "Read web development and design insights",
            icon: FaNewspaper,
            category: "Navigation",
            action: () => {
                navigate("/blog");
                onClose();
            },
        },
        {
            id: "nav-contact",
            title: "Contact & Hire Me",
            subtitle: "Send a message or collaborate",
            icon: FaEnvelope,
            category: "Navigation",
            action: () => {
                navigate("/");
                setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 100);
                onClose();
            },
        },
        // Quick Actions
        {
            id: "action-resume",
            title: "View Interactive Resume",
            subtitle: "Preview curriculum vitae directly in modal",
            icon: FaFileAlt,
            category: "Actions",
            action: () => {
                onClose();
                if (onOpenResume) onOpenResume();
            },
        },
        {
            id: "action-copy-email",
            title: "Copy Email Address",
            subtitle: "ishwarawasthi3@gmail.com",
            icon: FaCopy,
            category: "Actions",
            action: () => {
                navigator.clipboard.writeText("ishwarawasthi3@gmail.com");
                success("Email copied to clipboard!");
                onClose();
            },
        },
        {
            id: "action-theme",
            title: isDark ? "Switch to Light Mode" : "Switch to Dark Mode",
            subtitle: "Toggle application theme palette",
            icon: isDark ? FaSun : FaMoon,
            category: "Actions",
            action: () => {
                const newTheme = isDark ? "light" : "dark";
                if (newTheme === "dark") {
                    document.documentElement.classList.add("dark");
                } else {
                    document.documentElement.classList.remove("dark");
                }
                localStorage.setItem("theme", newTheme);
                success(`Switched to ${newTheme} mode`);
                onClose();
            },
        },
        // Social Links
        {
            id: "social-github",
            title: "GitHub Profile",
            subtitle: "https://github.com/itsmeishwar",
            icon: FaGithub,
            category: "Social",
            action: () => {
                window.open("https://github.com/itsmeishwar", "_blank");
                onClose();
            },
        },
        {
            id: "social-linkedin",
            title: "LinkedIn Profile",
            subtitle: "https://www.linkedin.com/in/ishwar-awasthi-073606264/",
            icon: FaLinkedin,
            category: "Social",
            action: () => {
                window.open("https://www.linkedin.com/in/ishwar-awasthi-073606264/", "_blank");
                onClose();
            },
        },
    ];

    const filteredCommands = commands.filter((cmd) => {
        const full = `${cmd.title} ${cmd.subtitle} ${cmd.category}`.toLowerCase();
        return full.includes(query.toLowerCase());
    });

    useEffect(() => {
        if (isOpen) {
            setQuery("");
            setSelectedIndex(0);
            setTimeout(() => inputRef.current?.focus(), 50);
        }
    }, [isOpen]);

    useEffect(() => {
        setSelectedIndex(0);
    }, [query]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (!isOpen) return;

            if (e.key === "ArrowDown") {
                e.preventDefault();
                setSelectedIndex((prev) => (prev + 1) % (filteredCommands.length || 1));
            } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % (filteredCommands.length || 1));
            } else if (e.key === "Enter" && filteredCommands.length > 0) {
                e.preventDefault();
                filteredCommands[selectedIndex]?.action();
            } else if (e.key === "Escape") {
                e.preventDefault();
                onClose();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isOpen, filteredCommands, selectedIndex, onClose]);

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div 
                className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/70 backdrop-blur-sm"
                onClick={onClose}
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -20 }}
                    transition={{ duration: 0.2 }}
                    className="relative w-full max-w-xl bg-white dark:bg-[#151030] rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700/80 overflow-hidden"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Search Input */}
                    <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-200 dark:border-gray-800">
                        <FaSearch className="text-violet-500 text-lg flex-shrink-0" />
                        <input
                            ref={inputRef}
                            type="text"
                            placeholder="Type a command or search (e.g. 'projects', 'skills', 'email')..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            className="w-full bg-transparent text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-secondary outline-none text-base"
                        />
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600 dark:hover:text-white p-1 rounded-md transition-colors"
                        >
                            <FaTimes size={16} />
                        </button>
                    </div>

                    {/* Results List */}
                    <div className="max-h-80 overflow-y-auto p-2 divide-y divide-gray-100 dark:divide-gray-800/50">
                        {filteredCommands.length === 0 ? (
                            <div className="py-8 text-center text-gray-500 dark:text-secondary text-sm">
                                No matching commands found for "{query}".
                            </div>
                        ) : (
                            filteredCommands.map((item, idx) => {
                                const Icon = item.icon;
                                const isSelected = idx === selectedIndex;
                                return (
                                    <div
                                        key={item.id}
                                        onClick={item.action}
                                        onMouseEnter={() => setSelectedIndex(idx)}
                                        className={`flex items-center justify-between px-4 py-3 rounded-xl cursor-pointer transition-all ${
                                            isSelected
                                                ? "bg-violet-600 text-white shadow-md shadow-violet-600/30"
                                                : "text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/5"
                                        }`}
                                    >
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div
                                                className={`p-2 rounded-lg ${
                                                    isSelected
                                                        ? "bg-white/20 text-white"
                                                        : "bg-gray-100 dark:bg-white/5 text-violet-500"
                                                }`}
                                            >
                                                <Icon size={16} />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="font-semibold text-sm truncate">{item.title}</p>
                                                <p
                                                    className={`text-xs truncate ${
                                                        isSelected
                                                            ? "text-violet-100"
                                                            : "text-gray-500 dark:text-secondary"
                                                    }`}
                                                >
                                                    {item.subtitle}
                                                </p>
                                            </div>
                                        </div>

                                        <span
                                            className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full ${
                                                isSelected
                                                    ? "bg-white/20 text-white"
                                                    : "bg-gray-100 dark:bg-white/5 text-gray-500 dark:text-secondary"
                                            }`}
                                        >
                                            {item.category}
                                        </span>
                                    </div>
                                );
                            })
                        )}
                    </div>

                    {/* Footer helper */}
                    <div className="flex items-center justify-between px-5 py-2.5 bg-gray-50 dark:bg-[#100d25] border-t border-gray-200 dark:border-gray-800 text-[11px] text-gray-500 dark:text-secondary">
                        <div className="flex items-center gap-3">
                            <span><kbd className="px-1.5 py-0.5 bg-gray-200 dark:bg-gray-800 rounded font-mono">↑</kbd> <kbd className="px-1.5 py-0.5 bg-gray-200 dark:bg-gray-800 rounded font-mono">↓</kbd> Navigate</span>
                            <span><kbd className="px-1.5 py-0.5 bg-gray-200 dark:bg-gray-800 rounded font-mono">↵</kbd> Select</span>
                            <span><kbd className="px-1.5 py-0.5 bg-gray-200 dark:bg-gray-800 rounded font-mono">Esc</kbd> Close</span>
                        </div>
                        <span className="hidden sm:inline text-violet-500 font-semibold">Ishwar Awasthi Portfolio</span>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default CommandPalette;
