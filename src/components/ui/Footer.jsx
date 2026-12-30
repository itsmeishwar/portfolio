import { Link } from "react-router-dom";
import SocialLinks from "./SocialLinks";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative z-10 mt-10 bg-[#213c31] text-[#fffdf8]">
            <div className="mx-auto max-w-7xl px-6 py-12 sm:px-16 sm:py-16">
                <div className="grid gap-10 sm:grid-cols-[1.2fr_0.8fr] sm:items-end">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#bad0c1]">
                            Ishwar Awasthi
                        </p>
                        <h2 className="mt-4 max-w-xl font-display text-4xl leading-tight sm:text-5xl">
                            Good work starts with a good conversation.
                        </h2>
                        <a
                            href="mailto:ishwarawasthi3@gmail.com"
                            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#dce9df] underline decoration-[#8aac98] underline-offset-4 transition-colors hover:text-white"
                        >
                            ishwarawasthi3@gmail.com
                            <span aria-hidden="true">↗</span>
                        </a>
                    </div>

                    <div className="sm:justify-self-end">
                        <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-[#bad0c1]">
                            Explore
                        </p>
                        <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-8 gap-y-3">
                            <a href="/#about" className="text-sm text-[#e2e8e1] transition-colors hover:text-white">About</a>
                            <a href="/#skills" className="text-sm text-[#e2e8e1] transition-colors hover:text-white">Skills</a>
                            <a href="/#work" className="text-sm text-[#e2e8e1] transition-colors hover:text-white">Experience</a>
                            <a href="/#projects" className="text-sm text-[#e2e8e1] transition-colors hover:text-white">Selected work</a>
                            <Link to="/blog" className="text-sm text-[#e2e8e1] transition-colors hover:text-white">Blog</Link>
                            <a href="/#contact" className="text-sm text-[#e2e8e1] transition-colors hover:text-white">Contact</a>
                        </nav>
                        <SocialLinks className="mt-6" />
                    </div>
                </div>

                <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-5 text-xs text-[#c5d0c8] sm:flex-row sm:items-center sm:justify-between">
                    <p>© {currentYear} Ishwar Awasthi</p>
                    <p>Kathmandu, Nepal</p>
                    <a href="#top" className="font-semibold transition-colors hover:text-white">
                        Back to top ↑
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
