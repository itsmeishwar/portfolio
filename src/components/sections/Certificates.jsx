import React, { useState } from "react";
import { motion } from "framer-motion";
import { styles } from "../../styles";
import { SectionWrapper } from "../../hoc";
import { fadeIn, textVariant } from "../../utils/motion";
import { FaTimes, FaSearchPlus } from "react-icons/fa";

const certificates = [
    {
        title: "AWS Cloud Fundamentals & Workshop",
        provider: "Amazon Web Services",
        duration: "2025 – 2026",
        image: "/aws_certificate.jpg",
        orientation: "landscape",
    },
    {
        title: "Git & GitHub Workshop",
        provider: "BCA Club of Etech Spark (BCES) & ACEM",
        duration: "January 14 – 16, 2026",
        image: "/git_github_certificate.jpg",
        orientation: "landscape",
    },
    {
        title: "Diploma in Office Management",
        provider: "Kirtipur Valley Institute",
        duration: "2079 (BS)",
        image: "/kirtipur_certificate.jpg",
        orientation: "portrait",
    },
];

const CertificateCard = ({ index, title, provider, duration, image, orientation, onImageClick }) => {
    return (
        <motion.div
            variants={fadeIn("up", "spring", index * 0.1, 0.6)}
            className="w-full bg-tertiary p-6 rounded-xl border border-black-100 hover:border-white-100 transition-colors flex flex-col justify-between group"
        >
            <div className="flex-1">
                <h3 className="text-lg font-bold text-white-100 mb-3">
                    {title}
                </h3>

                <div className="space-y-1 mb-6 text-sm">
                    <p className="text-secondary">
                        <span className="font-semibold text-white-100">Provider: </span>
                        {provider}
                    </p>
                    <p className="text-secondary">
                        <span className="font-semibold text-white-100">Date: </span>
                        {duration}
                    </p>
                </div>
            </div>

            {image && (
                <div
                    onClick={() => onImageClick(image, title, orientation)}
                    className="relative mt-auto w-full h-56 rounded-lg overflow-hidden border border-black-100 cursor-pointer bg-primary"
                >
                    <img
                        src={image}
                        alt={`${title} Certificate`}
                        className="w-full h-full object-contain"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                        <div className="bg-white text-black p-3 rounded-full">
                            <FaSearchPlus size={16} />
                        </div>
                    </div>
                </div>
            )}
        </motion.div>
    );
};

const Certificates = () => {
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
                <h2 className={styles.sectionHeadText}>Trainings and certificates</h2>
            </motion.div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
                {certificates.map((cert, index) => (
                    <CertificateCard
                        key={`cert-${index}`}
                        index={index}
                        {...cert}
                        onImageClick={handleImageClick}
                    />
                ))}
            </div>

            {selectedImg && (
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
            )}
        </>
    );
};

export default SectionWrapper(Certificates, "certificates");