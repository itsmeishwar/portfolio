import { motion } from "framer-motion";

import { SectionWrapper } from "../../hoc";
import { experiences } from "../../data/experienceData";
import SectionHeading from "../ui/SectionHeading";

const ExperienceCard = ({ experience, index }) => (
    <motion.li
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, delay: index * 0.08 }}
        className="relative md:grid md:grid-cols-2 md:gap-16"
    >
        <span
            aria-hidden="true"
            className="absolute left-0 top-7 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--accent)] bg-primary font-display text-sm text-[var(--accent)] md:left-1/2 md:-translate-x-1/2"
        >
            {String(index + 1).padStart(2, "0")}
        </span>
        <article
            className={`ml-12 rounded-2xl border border-[var(--black-100)] bg-tertiary/90 p-6 sm:p-7 md:ml-0 ${
                index % 2 === 0 ? "md:col-start-1" : "md:col-start-2"
            }`}
        >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                    <h3 className="text-xl font-bold text-white-100">{experience.title}</h3>
                    <p className="mt-1 text-sm font-medium text-secondary">
                        {experience.company} · {experience.location}
                    </p>
                </div>
                <time className="shrink-0 rounded-full bg-[var(--black-200)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)]">
                    {experience.date}
                </time>
            </div>
            <ul className="mt-5 space-y-3">
                {experience.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-7 text-secondary">
                        <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-coral)]" />
                        <span>{point}</span>
                    </li>
                ))}
            </ul>
        </article>
    </motion.li>
);

const Experience = () => (
    <>
        <SectionHeading
            eyebrow="Experience"
            title="Work shaped by people and products."
            description="A timeline of design roles across product interfaces, prototypes, and responsive front-end collaboration."
        />
        <ol className="relative mt-10 space-y-6 before:absolute before:bottom-5 before:left-[17px] before:top-5 before:w-px before:bg-[var(--black-100)] md:space-y-8 md:before:left-1/2">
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

export default SectionWrapper(Experience, "work");
