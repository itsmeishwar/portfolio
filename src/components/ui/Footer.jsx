import React from "react";
import SocialLinks from "./SocialLinks";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full border-t border-black-100 bg-tertiary/80 py-10">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                    <div>
                        <h3 className="font-display text-2xl text-white-100">Ishwar Awasthi</h3>
                        <p className="text-secondary text-sm mt-1">
                            UI/UX Designer &amp; Front-End Developer · Kathmandu, Nepal
                        </p>
                    </div>

                    <SocialLinks className="justify-start" />
                </div>

                <div className="border-t border-black-100 mt-8 pt-6 flex flex-col sm:flex-row justify-between gap-2 text-secondary text-[13px]">
                    <p>&copy; {currentYear} Ishwar Awasthi</p>
                    <p>ishwarawasthi3@gmail.com</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;