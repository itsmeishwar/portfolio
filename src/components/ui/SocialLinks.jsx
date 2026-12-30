import React from 'react';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';
import { SiX } from 'react-icons/si';

const SocialLinks = ({ className = "" }) => {
    const socialLinks = [
        { name: 'LinkedIn', icon: FaLinkedin, color: '#0A66C2', url: 'https://www.linkedin.com/in/ishwar-awasthi-073606264/' },
        { name: 'GitHub', icon: FaGithub, color: '#24292F', url: 'https://github.com/itsmeishwar' },
        { name: 'X', icon: SiX, color: '#111111', url: 'https://x.com/ishwar_awa26209' },
        { name: 'Email', icon: FaEnvelope, color: '#2E6652', url: 'mailto:ishwarawasthi3@gmail.com' },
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
                        style={{ color: social.color, "--social-color": social.color }}
                        className="group flex h-10 w-10 items-center justify-center rounded-full border border-black-100 bg-tertiary transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--social-color)] hover:bg-white"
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