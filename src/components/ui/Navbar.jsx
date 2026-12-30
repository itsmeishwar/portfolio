import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { styles } from "../../styles";
import { FaBars, FaTimes, FaSun, FaMoon, FaSearch, FaFileAlt } from "react-icons/fa";

const navLinks = [
    {
        id: "about",
        title: "About",
    },
    {
        id: "skills",
        title: "Skills",
    },
    {
        id: "work",
        title: "Experience",
    },
    {
        id: "projects",
        title: "Projects",
    },
    {
        id: "certificates",
        title: "Certificates",
    },
    {
        id: "blog",
        title: "Blog",
    },
    {
        id: "contact",
        title: "Contact",
    },
];

const Navbar = ({ onOpenSearch, onOpenResume }) => {
    const [active, setActive] = useState("");
    const [toggle, setToggle] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY;
            if (scrollTop > 80) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }

            // Simple active section detection for single-page layout
            if (location.pathname === "/") {
                const sections = navLinks
                    .filter((link) => link.id !== "blog")
                    .map((link) => document.getElementById(link.id))
                    .filter(Boolean);

                const scrollPosition = window.scrollY + 200;

                for (let i = sections.length - 1; i >= 0; i--) {
                    const section = sections[i];
                    if (section.offsetTop <= scrollPosition) {
                        const matchingLink = navLinks.find((l) => l.id === section.id);
                        if (matchingLink) {
                            setActive(matchingLink.title);
                            break;
                        }
                    }
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [location.pathname]);

    useEffect(() => {
        if (theme === "dark") {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === "dark" ? "light" : "dark");
    };

    const handleHireMe = () => {
        setActive("Contact");
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <nav
            className={`${styles.paddingX} w-full flex items-center py-4 fixed top-0 z-30 transition-all duration-300 ${
                scrolled 
                    ? "bg-white/85 dark:bg-[#050816]/85 backdrop-blur-md shadow-lg border-b border-gray-200/50 dark:border-white/5" 
                    : "bg-transparent"
            }`}
        >
            <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
                <Link
                    to="/"
                    className="flex items-center gap-2 group"
                    onClick={() => {
                        setActive("");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                >
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center text-white font-black text-lg shadow-md group-hover:scale-105 transition-transform">
                        IA
                    </div>
                    <p className="text-gray-900 dark:text-white text-[17px] font-bold cursor-pointer flex items-center">
                        Ishwar&nbsp;
                        <span className="sm:inline hidden font-medium text-gray-600 dark:text-gray-300">Awasthi</span>
                    </p>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex flex-row gap-6 items-center">
                    <ul className="list-none flex flex-row gap-6">
                        {navLinks.map((nav) => {
                            const isCurrent = active === nav.title;
                            return (
                                <li
                                    key={nav.id}
                                    className={`${
                                        isCurrent 
                                            ? "text-violet-600 dark:text-violet-400 font-bold" 
                                            : "text-gray-600 dark:text-secondary font-medium"
                                    } hover:text-violet-600 dark:hover:text-white text-[15px] cursor-pointer transition-colors relative py-1`}
                                    onClick={() => {
                                        if (nav.id !== "blog") {
                                            setActive(nav.title);
                                            document.getElementById(nav.id)?.scrollIntoView({ behavior: "smooth" });
                                        }
                                    }}
                                >
                                    {nav.id === "blog" ? (
                                        <Link to="/blog">{nav.title}</Link>
                                    ) : (
                                        <a href={`#${nav.id}`}>{nav.title}</a>
                                    )}

                                    {isCurrent && (
                                        <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-violet-600 to-indigo-500 rounded-full" />
                                    )}
                                </li>
                            );
                        })}
                    </ul>

                    <div className="flex gap-2.5 items-center pl-2 border-l border-gray-200 dark:border-white/10">
                        {/* Quick Command Palette Search Button */}
                        {onOpenSearch && (
                            <button
                                onClick={onOpenSearch}
                                className="p-2 rounded-xl bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 text-gray-700 dark:text-gray-300 transition-all text-sm flex items-center gap-1.5 cursor-pointer"
                                title="Search (Ctrl + K)"
                                aria-label="Open Command Search"
                            >
                                <FaSearch size={13} className="text-violet-500" />
                                <kbd className="hidden xl:inline text-[10px] px-1 bg-gray-200 dark:bg-gray-800 rounded font-mono">⌘K</kbd>
                            </button>
                        )}

                        {/* Theme Toggle Button */}
                        <button
                            onClick={toggleTheme}
                            className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-white/5 text-amber-500 dark:text-yellow-400 transition-all text-base cursor-pointer"
                            aria-label="Toggle Theme"
                        >
                            {theme === "dark" ? <FaSun /> : <FaMoon />}
                        </button>

                        {/* Interactive CV Modal Trigger */}
                        <button
                            onClick={onOpenResume}
                            className="flex items-center gap-1.5 border border-gray-300 dark:border-white/15 text-gray-800 dark:text-white px-3.5 py-1.5 rounded-xl font-semibold hover:bg-gray-100 dark:hover:bg-white/10 transition-all text-[13px] cursor-pointer"
                        >
                            <FaFileAlt size={12} className="text-violet-500" />
                            <span>CV</span>
                        </button>

                        {/* Hire Me CTA Button */}
                        <button
                            onClick={handleHireMe}
                            className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white px-4 py-1.5 rounded-xl font-semibold shadow-sm hover:shadow-lg hover:shadow-violet-500/30 hover:scale-105 transition-all text-[13px] cursor-pointer"
                        >
                            Hire Me
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                <div className="lg:hidden flex items-center gap-2">
                    {onOpenSearch && (
                        <button
                            onClick={onOpenSearch}
                            className="p-2 rounded-lg bg-gray-100 dark:bg-white/5 text-violet-500"
                            aria-label="Open search"
                        >
                            <FaSearch size={14} />
                        </button>
                    )}

                    <button
                        onClick={toggleTheme}
                        className="p-2 text-amber-500 dark:text-yellow-400 text-lg cursor-pointer"
                        aria-label="Toggle theme"
                    >
                        {theme === "dark" ? <FaSun /> : <FaMoon />}
                    </button>

                    <div
                        className="text-gray-900 dark:text-white text-xl cursor-pointer p-1"
                        onClick={() => setToggle(!toggle)}
                        aria-label="Toggle menu"
                    >
                        {toggle ? <FaTimes /> : <FaBars />}
                    </div>

                    {/* Mobile Drawer Menu */}
                    <div
                        className={`${
                            !toggle ? "hidden" : "flex"
                        } p-6 bg-white dark:bg-[#151030] absolute top-16 right-0 mx-4 my-2 min-w-[220px] z-40 rounded-2xl sidebar shadow-2xl border border-gray-200 dark:border-gray-800 flex-col gap-4`}
                    >
                        <ul className="list-none flex flex-col gap-3">
                            {navLinks.map((nav) => (
                                <li
                                    key={nav.id}
                                    className={`font-medium cursor-pointer text-[15px] ${
                                        active === nav.title ? "text-violet-600 dark:text-violet-400 font-bold" : "text-gray-700 dark:text-secondary"
                                    }`}
                                    onClick={() => {
                                        setToggle(false);
                                        if (nav.id !== "blog") {
                                            setActive(nav.title);
                                            document.getElementById(nav.id)?.scrollIntoView({ behavior: "smooth" });
                                        }
                                    }}
                                >
                                    {nav.id === "blog" ? (
                                        <Link to="/blog">{nav.title}</Link>
                                    ) : (
                                        <a href={`#${nav.id}`}>{nav.title}</a>
                                    )}
                                </li>
                            ))}
                        </ul>

                        <div className="w-full h-[1px] bg-gray-200 dark:bg-white/10 my-1"></div>

                        <div className="flex flex-col gap-2">
                            <button
                                onClick={() => {
                                    setToggle(false);
                                    if (onOpenResume) onOpenResume();
                                }}
                                className="w-full py-2 px-3 text-center rounded-xl bg-gray-100 dark:bg-white/5 text-gray-900 dark:text-white text-sm font-semibold flex items-center justify-center gap-2"
                            >
                                <FaFileAlt size={12} className="text-violet-500" />
                                <span>Preview Resume / CV</span>
                            </button>
                            <button
                                onClick={() => {
                                    setToggle(false);
                                    handleHireMe();
                                }}
                                className="w-full py-2 px-3 text-center rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-bold shadow"
                            >
                                Hire Me
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;