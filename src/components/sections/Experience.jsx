import React from "react";
import {
    VerticalTimeline,
    VerticalTimelineElement,
} from "react-vertical-timeline-component";
import { motion } from "framer-motion";
import "react-vertical-timeline-component/style.min.css";
import { styles } from "../../styles";
import { SectionWrapper } from "../../hoc";
import { textVariant } from "../../utils/motion";
import { FaLaptopCode, FaPencilRuler } from "react-icons/fa";

const experiences = [
    {
        title: "UI/UX Designer",
        company_name: "Samasta Groups Pvt. Ltd",
        icon: <FaPencilRuler size={24} />,
        date: "May 2026 – Present",
        points: [
            "Design and maintain UI/UX workflows, wireframes, and high-fidelity prototypes for company products using Figma.",
            "Collaborate with other teams to deliver responsive, user-friendly UI design.",
        ],
    },
    {
        title: "UI/UX Designer",
        company_name: "Frontbase INC, Kathmandu",
        icon: <FaLaptopCode size={24} />,
        date: "November 2025 – February 2026",
        points: [
            "Designed user-centered interfaces and interactive prototypes for web and mobile applications using Figma.",
            "Applied React JS knowledge to support front-end development and smooth design-to-code handoff.",
        ],
    },
];

const ExperienceCard = ({ experience }) => {
    return (
        <VerticalTimelineElement
            contentStyle={{
                background: "var(--tertiary)",
                color: "var(--white-100)",
                boxShadow: "none",
                border: "1px solid var(--black-100)",
                borderRadius: "12px",
            }}
            contentArrowStyle={{
                borderRight: "7px solid var(--black-100)",
            }}
            date={experience.date}
            iconStyle={{
                background: "var(--white-100)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
            }}
            icon={
                <div
                    style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        width: "100%",
                        height: "100%",
                        color: "var(--primary)",
                    }}
                >
                    {experience.icon}
                </div>
            }
        >
            <div>
                <h3
                    style={{
                        color: "var(--white-100)",
                        fontSize: "20px",
                        fontWeight: 700,
                        marginBottom: "4px",
                    }}
                >
                    {experience.title}
                </h3>
                <p
                    style={{
                        color: "var(--secondary)",
                        fontSize: "15px",
                        fontWeight: 600,
                        margin: 0,
                    }}
                >
                    {experience.company_name}
                </p>
            </div>

            <ul className="mt-5 list-disc ml-5 space-y-2">
                {experience.points.map((point, index) => (
                    <li
                        key={`experience-point-${index}`}
                        style={{
                            color: "var(--secondary)",
                            fontSize: "14px",
                            paddingLeft: "4px",
                            lineHeight: 1.7,
                        }}
                    >
                        {point}
                    </li>
                ))}
            </ul>
        </VerticalTimelineElement>
    );
};

const Experience = () => {
    return (
        <>
            <motion.div variants={textVariant()}>
                <p className={styles.sectionSubText}>Experience</p>
                <h2 className={styles.sectionHeadText}>Work experience</h2>
            </motion.div>

            <div className="mt-20 flex flex-col">
                <VerticalTimeline lineColor="var(--black-100)">
                    {experiences.map((experience, index) => (
                        <ExperienceCard key={index} experience={experience} />
                    ))}
                </VerticalTimeline>
            </div>
        </>
    );
};

export default SectionWrapper(Experience, "work");