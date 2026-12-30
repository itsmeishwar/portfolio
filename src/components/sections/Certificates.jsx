import React, { useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { styles } from "../../styles";
import { SectionWrapper } from "../../hoc";
import { fadeIn, textVariant } from "../../utils/motion";
import {
    FaTimes, FaFileAlt, FaExternalLinkAlt,
    FaChevronRight, FaAward, FaCheck,
} from "react-icons/fa";
import { certificates, featuredCertificates } from "../../data/certificatesData";

const getVerifyUrl = (cert) => {
    const code = cert.verifyUrl?.split("/").pop();
    return code ? `https://www.coursera.org/verify/${code}` : cert.verifyUrl;
};

/* Physical certificates verified to name Ishwar Awasthi */
const imageCertificates = [
    {
        title: "Git & GitHub Workshop",
        provider: "BCA Club of Etech Spark (BCES) & ACEM",
        date: "January 14 – 16, 2026",
        image: "/certificates/git_github_certificate.jpg",
        orientation: "landscape",
    },
    {
        title: "Diploma in Office Management",
        provider: "Kirtipur Valley Institute",
        date: "2079 (BS)",
        image: "/certificates/kirtipur_certificate.jpg",
        orientation: "portrait",
    },
];

/* ── Featured card (homepage) ── */
const FeaturedCard = ({ cert, index }) => (
    <motion.div
        variants={fadeIn("up", "spring", index * 0.12, 0.6)}
            className="group relative w-full bg-tertiary/90 p-6 rounded-xl border border-black-100 hover:border-[var(--accent)] transition-all duration-300 flex flex-col"
    >
        <div className="flex items-center justify-between mb-5">
            <span className="text-[11px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md border border-black-100 text-secondary">
                {cert.provider}
            </span>
            <FaAward className="text-secondary group-hover:text-white-100 transition-colors" size={20} />
        </div>

        <h3 className="text-lg font-bold text-white-100 leading-snug mb-3">
            {cert.title}
        </h3>

        <p className="text-secondary text-sm mb-6">
            {cert.courses > 1 ? `${cert.courses}-course programme` : "Course completion"} · {cert.date}
        </p>

        <div className="mt-auto flex items-center gap-3 pt-5 border-t border-black-100">
            <a
                href={cert.file}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[var(--accent)] text-white text-[12px] font-bold hover:bg-[var(--accent-blue)] transition-colors"
            >
                <FaFileAlt size={12} />
                View PDF
            </a>
            <a
                href={getVerifyUrl(cert)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-[var(--accent-blue)] text-[var(--accent-blue)] text-[12px] font-semibold hover:bg-[var(--accent-blue)] hover:text-white transition-colors"
            >
                <FaExternalLinkAlt size={11} />
                Verify
            </a>
        </div>
    </motion.div>
);

/* ── All-certificates modal ── */
const AllCertificatesModal = ({ onClose, onPreviewImage }) => {
    const [filter, setFilter] = useState("all");
    const filters = [
        { id: "all", label: `All (${certificates.length + imageCertificates.length})` },
        { id: "program", label: `Programmes (${certificates.filter((c) => c.program).length})` },
        { id: "course", label: `Courses (${certificates.filter((c) => !c.program).length})` },
    ];

    const visible = certificates.filter((c) =>
        filter === "all" ? true : filter === "program" ? c.program : !c.program
    );

    return createPortal(
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
            onClick={onClose}
        >
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.25 }}
                className="relative w-full max-w-4xl bg-primary text-white-100 rounded-xl border border-black-100 my-8 max-h-[86vh] flex flex-col overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-black-100">
                    <div>
                        <h3 className="text-xl font-black text-white-100">All certificates</h3>
                        <p className="text-secondary text-sm mt-1">
                            {certificates.length} online courses and programmes, plus {imageCertificates.length} training
                            certificates. Open any PDF or verify it on Coursera.
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-lg hover:bg-tertiary text-secondary hover:text-white-100 transition-colors cursor-pointer flex-shrink-0"
                        aria-label="Close certificates"
                    >
                        <FaTimes size={18} />
                    </button>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-2 px-6 py-4 border-b border-black-100">
                    {filters.map((f) => (
                        <button
                            key={f.id}
                            onClick={() => setFilter(f.id)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                                filter === f.id
                                    ? "bg-[var(--accent)] text-white"
                                    : "border border-black-100 text-secondary hover:text-white-100"
                            }`}
                        >
                            {f.label}
                        </button>
                    ))}
                </div>

                {/* List */}
                <div className="overflow-y-auto p-4 sm:p-6 space-y-2">
                    {visible.map((cert) => (
                        <div
                            key={cert.file}
                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-lg bg-tertiary/60 border border-black-100 hover:border-white-100 transition-colors"
                        >
                            <div className="flex items-start gap-3 min-w-0">
                                <span className="mt-0.5 w-7 h-7 rounded-full border border-black-100 flex items-center justify-center flex-shrink-0 text-secondary">
                                    {cert.program ? <FaAward size={12} /> : <FaCheck size={11} />}
                                </span>
                                <div className="min-w-0">
                                    <p className="text-sm font-bold text-white-100 leading-snug">
                                        {cert.title}
                                    </p>
                                    <p className="text-xs text-secondary mt-0.5">
                                        {cert.provider} · {cert.date}
                                        {cert.courses > 1 ? ` · ${cert.courses} courses` : ""}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 sm:flex-shrink-0 pl-10 sm:pl-0">
                                <a
                                    href={cert.file}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--accent)] text-white text-[11px] font-bold hover:bg-[var(--accent-blue)] transition-colors"
                                >
                                    <FaFileAlt size={10} />
                                    PDF
                                </a>
                                <a
                                    href={getVerifyUrl(cert)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-black-100 text-white-100 text-[11px] font-semibold hover:border-white-100 transition-colors"
                                >
                                    <FaExternalLinkAlt size={10} />
                                    Verify
                                </a>
                            </div>
                        </div>
                    ))}

                    {/* Image certificates */}
                    {filter === "all" && imageCertificates.length > 0 && (
                        <div className="pt-4 mt-4 border-t border-black-100">
                            <p className="text-xs font-bold uppercase tracking-wider text-secondary mb-3">
                                Training certificates
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {imageCertificates.map((cert) => (
                                    <button
                                        key={cert.image}
                                        onClick={() => onPreviewImage(cert.image, cert.title, cert.orientation)}
                                        className="text-left p-3 rounded-lg bg-tertiary/60 border border-black-100 hover:border-white-100 transition-colors cursor-pointer"
                                    >
                                        <p className="text-xs font-bold text-white-100 leading-snug">
                                            {cert.title}
                                        </p>
                                        <p className="text-[11px] text-secondary mt-1">
                                            {cert.provider} · {cert.date}
                                        </p>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </motion.div>
        </motion.div>,
        document.body
    );
};

const Certificates = () => {
    const [showAll, setShowAll] = useState(false);
    const [selectedImg, setSelectedImg] = useState(null);
    const [selectedTitle, setSelectedTitle] = useState("");
    const [selectedOrientation, setSelectedOrientation] = useState("landscape");

    const handleImageClick = (img, title, orientation) => {
        setSelectedImg(img);
        setSelectedTitle(title);
        setSelectedOrientation(orientation);
    };

    return (
        <>
            <motion.div variants={textVariant()}>
                <p className={styles.sectionSubText}>Certificates</p>
                <h2 className={styles.sectionHeadText}>Certifications</h2>
            </motion.div>

            <motion.p
                variants={fadeIn("", "", 0.1, 1)}
                className="mt-4 text-secondary text-[16px] max-w-3xl leading-relaxed"
            >
                Online courses and professional programmes completed on Coursera,
                plus {imageCertificates.length} training certificates. A few of the main programmes:
            </motion.p>

            {/* Featured programmes */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                {featuredCertificates.map((cert, index) => (
                    <FeaturedCard key={cert.file} cert={cert} index={index} />
                ))}
            </div>

            {/* View all */}
            <motion.div
                variants={fadeIn("", "", 0.2, 1)}
                className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
                <button
                    onClick={() => setShowAll(true)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[var(--accent)] text-[var(--accent)] font-semibold text-sm hover:bg-[var(--accent)] hover:text-white transition-colors cursor-pointer"
                >
                    View all {certificates.length + imageCertificates.length} certificates
                    <FaChevronRight size={12} />
                </button>
                <span className="text-secondary text-sm">
                    Includes {imageCertificates.length} training certificates — open any PDF to read it.
                </span>
            </motion.div>

            {/* All certificates modal */}
            <AnimatePresence>
                {showAll && (
                    <AllCertificatesModal
                        onClose={() => setShowAll(false)}
                        onPreviewImage={(img, title, orientation) => {
                            setShowAll(false);
                            handleImageClick(img, title, orientation);
                        }}
                    />
                )}
            </AnimatePresence>

            {/* Image lightbox */}
            {selectedImg && createPortal((
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 cursor-zoom-out"
                    onClick={() => setSelectedImg(null)}
                >
                    <div
                        className={`relative flex flex-col items-center cursor-default ${
                            selectedOrientation === "portrait"
                                ? "max-w-lg w-full max-h-[90vh]"
                                : "max-w-4xl w-full max-h-[85vh]"
                        }`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            className="absolute -top-12 right-0 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-colors cursor-pointer"
                            onClick={() => setSelectedImg(null)}
                            aria-label="Close modal"
                        >
                            <FaTimes size={20} />
                        </button>

                        <img
                            src={selectedImg}
                            alt={`${selectedTitle} Certificate`}
                            className={`rounded-lg border border-white/10 ${
                                selectedOrientation === "portrait"
                                    ? "max-h-[80vh] w-auto object-contain"
                                    : "w-full max-h-[75vh] object-contain"
                            }`}
                        />

                        <p className="text-white text-base font-bold mt-4 text-center">
                            {selectedTitle}
                        </p>
                    </div>
                </div>
            ), document.body)}
        </>
    );
};

export default SectionWrapper(Certificates, "certificates");