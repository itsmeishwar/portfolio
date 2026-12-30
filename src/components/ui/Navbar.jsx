import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { styles } from "../../styles";
import { FaBars, FaTimes, FaFileAlt } from "react-icons/fa";

const navLinks = [
    { id: "about", title: "About" },
    { id: "skills", title: "Skills" },
    { id: "work", title: "Experience" },
    { id: "projects", title: "Projects" },
    { id: "certificates", title: "Certificates" },
    { id: "blog", title: "Blog" },
    { id: "contact", title: "Contact" },
];

const Navbar = () => {
    const [active, setActive] = useState("");
    const [toggle, setToggle] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 80);

            if (location.pathname === "/") {
                const sections = navLinks
                    .filter((link) => link.id !== "blog")
                    .map((link) => document.getElementById(link.id))
                    .filter(Boolean);

                const scrollPosition = 200;

                for (let i = sections.length - 1; i >= 0; i--) {
                    const section = sections[i];
                    if (section.getBoundingClientRect().top <= scrollPosition) {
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

    const handleHireMe = () => {
        setActive("Contact");
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <nav
            className={`${styles.paddingX} w-full flex items-center py-4 fixed top-0 z-40 transition-all duration-300 ${scrolled
                    ? "bg-primary/95 backdrop-blur-xl border-b border-black-100 shadow-sm"
                    : "bg-transparent"
                }`}
        >
            <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
                <Link
                    to="/"
                    className="flex items-center gap-2"
                    onClick={() => {
                        setActive("");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                >
                    <p className="text-white-100 text-[17px] font-bold">
                        Ishwar Awasthi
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
                                    className={`${isCurrent
                                            ? "text-white-100 font-bold"
                                            : "text-secondary font-medium"
                                        } hover:text-white-100 text-[15px] cursor-pointer transition-colors relative py-1`}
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
                                        <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[var(--accent)] rounded-full" />
                                    )}
                                </li>
                            );
                        })}
                    </ul>

                    <div className="flex gap-2.5 items-center pl-2 border-l border-black-100">
                        <a
                            href="/resource/Ishwar_Awasthi_CV.pdf"
                            download="Download CV.pdf"
                            className="flex items-center gap-1.5 whitespace-nowrap border border-[var(--accent-blue)] hover:bg-[var(--accent-blue)] hover:text-white text-[var(--accent-blue)] px-3.5 py-1.5 rounded-lg font-semibold transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] text-[13px]"
                        >
                            <FaFileAlt size={12} />
                            <span>Download CV</span>
                        </a>

                        <button
                            onClick={handleHireMe}
                            className="bg-[var(--accent)] text-white px-4 py-1.5 rounded-lg font-semibold hover:bg-[var(--accent-blue)] transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] text-[13px] cursor-pointer"
                        >
                            Hire Me
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                <div className="lg:hidden flex items-center gap-2">
                    <button
                        type="button"
                        className="text-[var(--accent)] text-xl cursor-pointer p-1"
                        onClick={() => setToggle(!toggle)}
                        aria-label="Toggle menu"
                        aria-expanded={toggle}
                        aria-controls="mobile-navigation"
                    >
                        {toggle ? <FaTimes /> : <FaBars />}
                    </button>

                    {/* Mobile Drawer Menu */}
                    <div
                        id="mobile-navigation"
                        className={`${!toggle ? "hidden" : "flex"
                            } p-6 bg-primary absolute top-16 right-0 mx-4 my-2 min-w-[220px] z-50 rounded-xl border border-black-100 flex-col gap-4`}
                    >
                        <ul className="list-none flex flex-col gap-3">
                            {navLinks.map((nav) => (
                                <li
                                    key={nav.id}
                                    className={`font-medium cursor-pointer text-[15px] ${active === nav.title ? "text-white-100 font-bold" : "text-secondary"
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

                        <div className="w-full h-[1px] bg-black-100 my-1"></div>

                        <a
                            href="/resource/Ishwar_Awasthi_CV.pdf"
                            download="Download CV.pdf"
                            onClick={() => setToggle(false)}
                            className="w-full py-2 px-3 text-center rounded-lg border border-black-100 text-white-100 text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.98]"
                        >
                            <FaFileAlt size={12} />
                            <span>Download CV</span>
                        </a>

                        <button
                            onClick={() => {
                                setToggle(false);
                                handleHireMe();
                            }}
                            className="w-full py-2 px-3 text-center rounded-lg bg-[var(--accent)] text-white text-sm font-bold hover:bg-[var(--accent-blue)] transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
                        >
                            Hire Me
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;