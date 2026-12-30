import React from 'react';
import { FaLinkedin, FaGithub, FaTwitter, FaEnvelope } from 'react-icons/fa';

const SocialLinks = ({ className = "" }) => {
    const socialLinks = [
        { name: 'LinkedIn', icon: FaLinkedin, url: 'https://www.linkedin.com/in/ishwar-awasthi-073606264/' },
        { name: 'GitHub', icon: FaGithub, url: 'https://github.com/itsmeishwar' },
        { name: 'Twitter', icon: FaTwitter, url: 'https://x.com/ishwar_awa26209' },
        { name: 'Email', icon: FaEnvelope, url: 'mailto:ishwarawasthi3@gmail.com' },
    ];

    return (
        <div className={`flex gap-3 ${className}`}>
            {socialLinks.map((social) => {
                const Icon = social.icon;
                const isMailto = social.url.startsWith('mailto:');
                return (
                    <a
                        key={social.name}
                        href={social.url}
                        target={isMailto ? undefined : "_blank"}
                        rel={isMailto ? undefined : "noopener noreferrer"}
                        className="w-11 h-11 rounded-full border border-black-100 flex items-center justify-center text-secondary hover:text-white-100 hover:border-white-100 transition-colors"
                        aria-label={social.name}
                    >
                        <Icon className="w-4 h-4" />
                    </a>
                );
            })}
        </div>
    );
};

export default SocialLinks;