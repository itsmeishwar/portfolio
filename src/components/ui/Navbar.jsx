import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaBars, FaFileAlt, FaTimes } from "react-icons/fa";

import { styles } from "../../styles";

const navLinks = [
    { id: "about", title: "About" },
    { id: "skills", title: "Skills" },
    { id: "work", title: "Experience" },
    { id: "projects", title: "Work" },
    { id: "certificates", title: "Certificates" },
    { id: "blog", title: "Blog" },
    { id: "contact", title: "Contact" },
];

const Navbar = () => {
    const [active, setActive] = useState("");
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 24);
            if (location.pathname !== "/") {
                setActive(location.pathname.startsWith("/blog") ? "Blog" : "");
                return;
            }

            const sections = navLinks
                .map((link) => document.getElementById(link.id))
                .filter(Boolean);
            const currentSection = sections
                .filter((section) => section.getBoundingClientRect().top <= 180)
                .pop();
            const currentLink = navLinks.find((link) => link.id === currentSection?.id);
            setActive(currentLink?.title ?? "");
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [location.pathname]);

    const goToSection = (sectionId) => {
        setMenuOpen(false);
        if (location.pathname !== "/") {
            navigate(`/#${sectionId}`);
            return;
        }

        setActive(navLinks.find((link) => link.id === sectionId)?.title ?? "");
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    };

    const handleHireMe = () => goToSection("contact");

    const renderNavigationLink = (nav) => {
        const isCurrent = active === nav.title;
        const className = `relative py-2 text-sm font-semibold transition-colors ${
            isCurrent ? "text-[var(--accent)]" : "text-secondary hover:text-white-100"
        }`;

        if (nav.id === "blog" && location.pathname === "/") {
            return (
                <a
                    href="#blog"
                    onClick={(event) => {
                        event.preventDefault();
                        goToSection("blog");
                    }}
                    className={className}
                    aria-current={isCurrent ? "location" : undefined}
                >
                    {nav.title}
                    {isCurrent && <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[var(--accent)]" />}
                </a>
            );
        }

        if (nav.id === "blog") {
            return (
                <Link
                    to="/blog"
                    onClick={() => setMenuOpen(false)}
                    className={className}
                    aria-current={isCurrent ? "page" : undefined}
                >
                    {nav.title}
                    {isCurrent && <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[var(--accent)]" />}
                </Link>
            );
        }

        if (location.pathname !== "/") {
            return (
                <Link
                    to={`/#${nav.id}`}
                    onClick={() => setMenuOpen(false)}
                    className={className}
                >
                    {nav.title}
                </Link>
            );
        }

        return (
            <a
                href={`#${nav.id}`}
                onClick={(event) => {
                    event.preventDefault();
                    goToSection(nav.id);
                }}
                className={className}
            >
                {nav.title}
                {isCurrent && <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[var(--accent)]" />}
            </a>
        );
    };

    return (
        <nav
            aria-label="Main navigation"
            className={`${styles.paddingX} fixed top-0 z-40 w-full border-b border-[var(--black-100)] bg-primary/95 backdrop-blur-xl transition-shadow duration-300 ${
                scrolled ? "shadow-sm" : ""
            }`}
        >
            <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-5">
                <Link
                    to="/"
                    className="shrink-0 text-[15px] font-bold tracking-tight text-white-100"
                    onClick={() => {
                        setActive("");
                        setMenuOpen(false);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                >
                    Ishwar Awasthi
                </Link>

                <div className="hidden items-center gap-6 lg:flex">
                    <ul className="flex items-center gap-4 xl:gap-5">
                        {navLinks.map((nav) => (
                            <li key={nav.id}>{renderNavigationLink(nav)}</li>
                        ))}
                    </ul>
                    <div className="flex items-center gap-2 border-l border-[var(--black-100)] pl-5">
                        <a
                            href="/resource/Ishwar_Awasthi_CV.pdf"
                            download="Ishwar_Awasthi_CV.pdf"
                            className="inline-flex items-center gap-2 rounded-full border border-[var(--black-100)] px-3.5 py-2 text-xs font-semibold text-secondary transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        >
                            <FaFileAlt size={12} />
                            CV
                        </a>
                        <button
                            type="button"
                            onClick={handleHireMe}
                            className="rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[var(--accent-blue)]"
                        >
                            Let’s talk
                        </button>
                    </div>
                </div>

                <button
                    type="button"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--black-100)] text-[var(--accent)] transition-colors hover:bg-tertiary lg:hidden"
                    onClick={() => setMenuOpen((open) => !open)}
                    aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                >
                    {menuOpen ? <FaTimes size={16} /> : <FaBars size={16} />}
                </button>
            </div>

            <div
                id="mobile-navigation"
                className={`${menuOpen ? "flex" : "hidden"} absolute left-4 right-4 top-[4.75rem] flex-col gap-5 rounded-2xl border border-[var(--black-100)] bg-tertiary p-5 shadow-xl lg:hidden`}
            >
                <ul className="grid grid-cols-2 gap-x-5 gap-y-2">
                    {navLinks.map((nav) => (
                        <li key={nav.id}>{renderNavigationLink(nav)}</li>
                    ))}
                </ul>
                <div className="flex gap-2 border-t border-[var(--black-100)] pt-4">
                    <a
                        href="/resource/Ishwar_Awasthi_CV.pdf"
                        download="Ishwar_Awasthi_CV.pdf"
                        onClick={() => setMenuOpen(false)}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[var(--black-100)] px-4 py-2.5 text-sm font-semibold text-secondary"
                    >
                        <FaFileAlt size={13} />
                        Download CV
                    </a>
                    <button
                        type="button"
                        onClick={handleHireMe}
                        className="flex-1 rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-bold text-white"
                    >
                        Let’s talk
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
