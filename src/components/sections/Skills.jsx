import { motion, useReducedMotion } from "framer-motion";

import { SectionWrapper } from "../../hoc";
import { brandIcons } from "../../data/brandIcons";
import SectionHeading from "../ui/SectionHeading";

const groups = [
    {
        label: "Design",
        description: "Research, wireframes, and polished prototypes",
        items: ["Figma", "Wireframing", "Prototyping", "Design systems", "User research"],
    },
    {
        label: "Frontend",
        description: "Accessible, responsive web experiences",
        items: ["React.js", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS", "HTML5", "CSS3"],
    },
    {
        label: "Mobile",
        description: "Cross-platform app development",
        items: ["Flutter", "Dart", "Firebase"],
    },
    {
        label: "Backend",
        description: "Services, data, and integrations",
        items: ["Node.js", "Express", "PostgreSQL", "REST APIs"],
    },
    {
        label: "Tools",
        description: "A reliable day-to-day workflow",
        items: ["Git", "GitHub", "Postman"],
    },
];

const SkillItem = ({ skill }) => {
    const BrandIcon = brandIcons[skill]?.Icon;

    return (
        <li className="inline-flex items-center gap-2 border-b border-transparent py-2 pr-5 text-sm font-medium text-secondary transition-colors hover:border-[var(--accent)] hover:text-white-100">
            {BrandIcon && (
                <BrandIcon
                    aria-hidden="true"
                    size={16}
                    style={{ color: brandIcons[skill].color }}
                />
            )}
            {skill}
        </li>
    );
};

const Skills = () => {
    const prefersReducedMotion = useReducedMotion();

    return (
        <>
            <SectionHeading
                eyebrow="Tools & skills"
                title="The toolkit behind the work."
                description="A working set of tools for shaping an idea, building it, and getting it into people’s hands."
            />

            <div className="mt-10 border-y border-[var(--black-100)]">
                {groups.map((group, index) => (
                    <motion.article
                        key={group.label}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                            duration: prefersReducedMotion ? 0 : 0.45,
                            delay: prefersReducedMotion ? 0 : index * 0.06,
                            ease: "easeOut",
                        }}
                        className={`grid gap-5 py-7 sm:grid-cols-[minmax(12rem,0.8fr)_1.4fr] sm:items-center sm:gap-8 ${
                            index > 0 ? "border-t border-[var(--black-100)]" : ""
                        }`}
                    >
                        <div className="flex gap-4">
                            <span
                                aria-hidden="true"
                                className="pt-1 font-display text-lg text-[var(--accent)]"
                            >
                                {String(index + 1).padStart(2, "0")}
                            </span>
                            <div>
                                <h3 className="font-display text-2xl text-white-100">{group.label}</h3>
                                <p className="mt-1 text-sm leading-6 text-secondary">{group.description}</p>
                            </div>
                        </div>
                        <ul className="flex flex-wrap items-center gap-x-1 gap-y-1 sm:border-l sm:border-[var(--black-100)] sm:pl-8">
                            {group.items.map((skill) => (
                                <SkillItem key={skill} skill={skill} />
                            ))}
                        </ul>
                    </motion.article>
                ))}
            </div>
        </>
    );
};

export default SectionWrapper(Skills, "skills");
