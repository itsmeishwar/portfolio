import { motion } from "framer-motion";
import { styles } from "../../styles";
import { SectionWrapper } from "../../hoc";
import { textVariant } from "../../utils/motion";
import { FaLaptopCode, FaPencilRuler } from "react-icons/fa";
import { experiences } from "../../data/experienceData";

const ExperienceCard = ({ experience, index }) => {
    const Icon = experience.id === "dry-ice-solutions" ? FaLaptopCode : FaPencilRuler;

    return (
        <li className="relative md:grid md:grid-cols-2 md:gap-14">
            <span aria-hidden="true" className="absolute left-[7px] top-7 z-10 flex h-5 w-5 items-center justify-center rounded-full border-4 border-primary bg-[var(--accent)] text-primary md:left-1/2 md:-translate-x-1/2">
                <Icon aria-hidden="true" size={11} />
            </span>
            <article
                className={`ml-10 rounded-xl border border-black-100 bg-tertiary/90 p-6 sm:p-8 hover:border-[var(--accent)] transition-colors md:ml-0 ${
                    index % 2 === 0 ? "md:col-start-1" : "md:col-start-2"
                }`}
            >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <h3 className="text-xl font-bold text-white-100">{experience.title}</h3>
                        <p className="mt-1 text-sm font-semibold text-secondary">
                            {experience.company} · {experience.location}
                        </p>
                    </div>
                    <time className="shrink-0 text-sm font-medium text-secondary">{experience.date}</time>
                </div>
                <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-secondary">
                    {experience.points.map((point) => (
                        <li key={point}>{point}</li>
                    ))}
                </ul>
            </article>
        </li>
    );
};

const Experience = () => {
    return (
        <>
            <motion.div variants={textVariant()}>
                <p className={styles.sectionSubText}>Experience</p>
                <h2 className={styles.sectionHeadText}>Work experience</h2>
            </motion.div>

            <ol className="relative mt-12 space-y-8 before:absolute before:bottom-0 before:left-[16px] before:top-0 before:w-px before:bg-[var(--black-100)] md:before:left-1/2">
                    {experiences.map((experience, index) => (
                        <ExperienceCard
                            key={experience.id}
                            experience={experience}
                            index={index}
                        />
                    ))}
            </ol>
        </>
    );
};

export default SectionWrapper(Experience, "work");