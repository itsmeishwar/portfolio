import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
    FaAward,
    FaCheck,
    FaExternalLinkAlt,
    FaFileAlt,
    FaTimes,
} from "react-icons/fa";

import { SectionWrapper } from "../../hoc";
import { certificates, featuredCertificates } from "../../data/certificatesData";
import SectionHeading from "../ui/SectionHeading";

const imageCertificates = [
    {
        title: "Git & GitHub Workshop",
        provider: "BCA Club of Etech Spark (BCES) & ACEM",
        date: "January 14 to 16, 2026",
        image: "/certificates/git_github_certificate.jpg",
        orientation: "landscape",
    },
    {
        title: "Diploma in Office Management",
        provider: "Kirtipur Valley Institute",
        date: "2079 BS",
        image: "/certificates/kirtipur_certificate.jpg",
        orientation: "portrait",
    },
];

const CertificateCover = ({ cert, index }) => (
    <div className={`relative flex aspect-[1.65] flex-col justify-between overflow-hidden rounded-xl p-5 ${
        index % 3 === 1 ? "bg-[#e6ede7]" : index % 3 === 2 ? "bg-[#efe5d7]" : "bg-[#e2e9e9]"
    }`}>
        <div className="absolute inset-3 rounded-lg border border-white/70" />
        <div className="relative flex items-center justify-between gap-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2d6551]">
                {cert.provider}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/75 px-2.5 py-1 text-[10px] font-bold text-[#2d6551]">
                <FaAward aria-hidden="true" size={12} />
                Verified
            </span>
        </div>
        <div className="relative">
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#59645d]">
                Certificate
            </span>
            <h3 className="mt-1 line-clamp-2 font-display text-xl leading-tight text-[#202a24]">
                {cert.title}
            </h3>
            <span className="mt-3 block h-px w-12 bg-[#b96548]" />
        </div>
    </div>
);

const FeaturedCard = ({ cert, index }) => (
    <motion.article
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, delay: index * 0.08 }}
        className="flex h-full flex-col rounded-2xl border border-[var(--black-100)] bg-tertiary/90 p-4 sm:p-5"
    >
        <CertificateCover cert={cert} index={index} />
        <div className="flex flex-1 flex-col px-1 pb-1 pt-5">
            <p className="text-xs font-semibold text-[var(--accent)]">
                {cert.provider} · {cert.date}
            </p>
            <h3 className="mt-2 text-lg font-bold leading-snug text-white-100">
                {cert.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-secondary">
                {cert.courses > 1 ? `${cert.courses}-course programme` : "Course certificate"}
            </p>
            <div className="mt-auto flex gap-2 pt-5">
                <a
                    href={cert.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-3 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[var(--accent-blue)]"
                >
                    <FaFileAlt size={12} />
                    Open PDF
                </a>
                <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Verify ${cert.title}`}
                    className="inline-flex items-center justify-center rounded-full border border-[var(--black-100)] px-3 text-[var(--accent)] transition-colors hover:border-[var(--accent)]"
                >
                    <FaExternalLinkAlt size={12} />
                </a>
            </div>
        </div>
    </motion.article>
);

const CertificateDocumentModal = ({ cert, onClose }) => {
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") onClose();
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [onClose]);

    return createPortal(
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-document-title"
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#17211c]/80 p-3 backdrop-blur-sm sm:p-6"
            onClick={onClose}
        >
            <section
                className="flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[var(--black-100)] bg-tertiary text-white-100 shadow-2xl"
                onClick={(event) => event.stopPropagation()}
            >
                <header className="flex items-center justify-between gap-4 border-b border-[var(--black-100)] px-4 py-3 sm:px-6">
                    <div className="min-w-0">
                        <p className="text-xs font-semibold text-[var(--accent)]">
                            {cert.provider} · {cert.date}
                        </p>
                        <h3 id="certificate-document-title" className="mt-1 truncate font-bold">
                            {cert.title}
                        </h3>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                        <a
                            href={cert.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Verify ${cert.title}`}
                            className="inline-flex h-9 w-9 items-center justify-center gap-2 rounded-full border border-[var(--black-100)] text-xs font-semibold text-[var(--accent)] transition-colors hover:border-[var(--accent)] sm:w-auto sm:px-3"
                        >
                            <FaCheck size={11} />
                            <span className="hidden sm:inline">Verify</span>
                        </a>
                        <a
                            href={cert.file}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${cert.title} PDF in a new tab`}
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--black-100)] text-[var(--accent)] transition-colors hover:border-[var(--accent)]"
                        >
                            <FaFileAlt size={12} />
                        </a>
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Close certificate preview"
                            className="rounded-full border border-[var(--black-100)] p-2 text-secondary transition-colors hover:text-white-100"
                        >
                            <FaTimes size={14} />
                        </button>
                    </div>
                </header>
                <iframe
                    src={cert.file}
                    title={`${cert.title} certificate PDF`}
                    className="h-[78vh] min-h-[360px] w-full bg-white"
                />
            </section>
        </div>,
        document.body
    );
};

const AllCertificatesModal = ({ onClose, onPreviewCertificate, onPreviewImage }) => {
    const [filter, setFilter] = useState("all");
    const filters = [
        { id: "all", label: "All" },
        { id: "program", label: "Programmes" },
        { id: "course", label: "Courses" },
    ];
    const visibleCertificates = certificates.filter((cert) =>
        filter === "all" ? true : filter === "program" ? cert.program : !cert.program
    );

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") onClose();
        };
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [onClose]);

    return createPortal(
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="all-certificates-title"
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#17211c]/75 p-4 backdrop-blur-sm"
            onClick={onClose}
        >
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.25 }}
                className="my-8 flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[var(--black-100)] bg-tertiary text-white-100 shadow-2xl"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="flex items-start justify-between gap-4 border-b border-[var(--black-100)] px-6 py-5 sm:px-8">
                    <div>
                        <p className="section-kicker">Learning & credentials</p>
                        <h3 id="all-certificates-title" className="mt-2 font-display text-2xl">
                            Certificates
                        </h3>
                        <p className="mt-1 text-sm text-secondary">
                            Browse the original documents and verification links.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-full border border-[var(--black-100)] p-2.5 text-secondary transition-colors hover:text-white-100"
                        aria-label="Close certificates"
                    >
                        <FaTimes size={15} />
                    </button>
                </div>

                <div className="flex flex-wrap gap-2 border-b border-[var(--black-100)] px-6 py-4 sm:px-8">
                    {filters.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => setFilter(item.id)}
                            aria-pressed={filter === item.id}
                            className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                                filter === item.id
                                    ? "bg-[var(--accent)] text-white"
                                    : "border border-[var(--black-100)] text-secondary hover:text-white-100"
                            }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>

                <div className="overflow-y-auto p-5 sm:p-8">
                    <div className="grid gap-3 sm:grid-cols-2">
                        {visibleCertificates.map((cert) => (
                            <article
                                key={cert.file}
                                className="flex items-start justify-between gap-4 rounded-xl border border-[var(--black-100)] bg-primary/60 p-4 transition-colors hover:border-[var(--accent)]"
                            >
                                <div className="flex min-w-0 items-start gap-3">
                                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--black-200)] text-[var(--accent)]">
                                        {cert.program ? <FaAward size={13} /> : <FaCheck size={12} />}
                                    </span>
                                    <div className="min-w-0">
                                        <h4 className="text-sm font-bold leading-snug text-white-100">
                                            {cert.title}
                                        </h4>
                                        <p className="mt-1 text-xs leading-5 text-secondary">
                                            {cert.provider} · {cert.date}
                                            {cert.courses > 1 ? ` · ${cert.courses} courses` : ""}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex shrink-0 gap-2">
                                    <button
                                        type="button"
                                        onClick={() => onPreviewCertificate(cert)}
                                        aria-label={`Preview ${cert.title} PDF`}
                                        className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)] text-white transition-colors hover:bg-[var(--accent-blue)]"
                                    >
                                        <FaFileAlt size={12} />
                                    </button>
                                    <a
                                        href={cert.verifyUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Verify ${cert.title}`}
                                        className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--black-100)] text-[var(--accent)] transition-colors hover:border-[var(--accent)]"
                                    >
                                        <FaExternalLinkAlt size={11} />
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>

                    {filter === "all" && (
                        <section className="mt-10">
                            <h4 className="text-sm font-bold text-white-100">Training certificates</h4>
                            <div className="mt-4 grid gap-4 sm:grid-cols-2">
                                {imageCertificates.map((cert) => (
                                    <article
                                        key={cert.image}
                                        className="overflow-hidden rounded-xl border border-[var(--black-100)] bg-primary/60"
                                    >
                                        <button
                                            type="button"
                                            onClick={() => onPreviewImage(cert.image, cert.title, cert.orientation)}
                                            className="block h-48 w-full cursor-zoom-in overflow-hidden bg-[var(--black-200)]"
                                            aria-label={`Preview ${cert.title}`}
                                        >
                                            <img
                                                src={cert.image}
                                                alt={cert.title}
                                                loading="lazy"
                                                className="h-full w-full object-contain p-2"
                                            />
                                        </button>
                                        <div className="p-4">
                                            <h5 className="text-sm font-bold text-white-100">{cert.title}</h5>
                                            <p className="mt-1 text-xs leading-5 text-secondary">
                                                {cert.provider} · {cert.date}
                                            </p>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </motion.div>
        </motion.div>,
        document.body
    );
};

const Certificates = () => {
    const [showAll, setShowAll] = useState(false);
    const [selectedCertificate, setSelectedCertificate] = useState(null);
    const [selectedImage, setSelectedImage] = useState(null);
    const [selectedTitle, setSelectedTitle] = useState("");
    const [selectedOrientation, setSelectedOrientation] = useState("landscape");

    useEffect(() => {
        if (!showAll && !selectedCertificate && !selectedImage) return undefined;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [showAll, selectedCertificate, selectedImage]);

    const previewImage = (image, title, orientation) => {
        setShowAll(false);
        setSelectedImage(image);
        setSelectedTitle(title);
        setSelectedOrientation(orientation);
    };

    const previewCertificate = (cert) => {
        setShowAll(false);
        setSelectedCertificate(cert);
    };

    return (
        <>
            <SectionHeading
                eyebrow="Licenses & certificates"
                title="Learning that keeps the work moving."
                description="A selection of completed programmes and courses, with the original documents available to view."
            />

            <div className="mt-10 grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
                {featuredCertificates.map((cert, index) => (
                    <FeaturedCard key={cert.file} cert={cert} index={index} />
                ))}
            </div>

            <div className="mt-7">
                <button
                    type="button"
                    onClick={() => setShowAll(true)}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--black-100)] bg-tertiary/80 px-5 py-3 text-sm font-bold text-[var(--accent)] transition-colors hover:border-[var(--accent)]"
                >
                    View all
                    <span aria-hidden="true">→</span>
                </button>
            </div>

            <AnimatePresence>
                {showAll && (
                    <AllCertificatesModal
                        onClose={() => setShowAll(false)}
                        onPreviewCertificate={previewCertificate}
                        onPreviewImage={previewImage}
                    />
                )}
            </AnimatePresence>

            {selectedCertificate && (
                <CertificateDocumentModal
                    cert={selectedCertificate}
                    onClose={() => setSelectedCertificate(null)}
                />
            )}

            {selectedImage && createPortal(
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={`${selectedTitle} preview`}
                    className="fixed inset-0 z-[60] flex cursor-zoom-out items-center justify-center bg-[#17211c]/90 p-4 backdrop-blur-sm"
                    onClick={() => setSelectedImage(null)}
                >
                    <div
                        className={`relative flex max-h-[90vh] w-full flex-col items-center ${
                            selectedOrientation === "portrait" ? "max-w-lg" : "max-w-5xl"
                        }`}
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button
                            type="button"
                            className="absolute -top-12 right-0 rounded-full border border-white/30 p-2.5 text-white transition-colors hover:bg-white/10"
                            onClick={() => setSelectedImage(null)}
                            aria-label="Close certificate preview"
                        >
                            <FaTimes size={18} />
                        </button>
                        <img
                            src={selectedImage}
                            alt={selectedTitle}
                            className={`max-h-[78vh] rounded-lg object-contain ${
                                selectedOrientation === "portrait" ? "w-auto" : "w-full"
                            }`}
                        />
                        <p className="mt-4 text-center text-sm font-bold text-white">{selectedTitle}</p>
                    </div>
                </div>,
                document.body
            )}
        </>
    );
};

export default SectionWrapper(Certificates, "certificates");
