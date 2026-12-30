import { motion } from "framer-motion";

import { SectionWrapper } from "../../hoc";
import { brandIcons } from "../../data/brandIcons";
import SectionHeading from "../ui/SectionHeading";

const groups = [
    {
        label: "Design",
        items: ["Figma", "Wireframing", "Prototyping", "Design systems", "User research"],
    },
    {
        label: "Frontend",
        items: ["React.js", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS", "HTML5", "CSS3"],
    },
    {
        label: "Mobile",
        items: ["Flutter", "Dart", "Firebase"],
    },
    {
        label: "Backend",
        items: ["Node.js", "Express", "PostgreSQL", "REST APIs"],
    },
    {
        label: "Tools",
        items: ["Git", "GitHub", "Postman"],
    },
];

const SkillItem = ({ skill }) => {
    const BrandIcon = brandIcons[skill]?.Icon;

    return (
        <li className="inline-flex items-center gap-2 rounded-full border border-[var(--black-100)] bg-primary/80 px-3 py-2 text-sm text-secondary transition-colors hover:border-[var(--accent)] hover:text-white-100">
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

const Skills = () => (
    <>
        <SectionHeading
            eyebrow="Tools & skills"
            title="A practical toolkit for design and development."
            description="The tools I use to move from early product ideas to polished, working interfaces."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2">
            {groups.map((group, index) => (
                <motion.article
                    key={group.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: index * 0.06 }}
                    className={`rounded-2xl border border-[var(--black-100)] bg-tertiary/80 p-6 sm:p-7 ${
                        index === 0 ? "md:col-span-2" : ""
                    }`}
                >
                    <div className="flex items-center justify-between gap-4">
                        <h3 className="text-lg font-bold text-white-100">{group.label}</h3>
                        <span className="font-display text-lg text-[var(--accent-coral)]">
                            {String(index + 1).padStart(2, "0")}
                        </span>
                    </div>
                    <ul className="mt-5 flex flex-wrap gap-2.5">
                        {group.items.map((skill) => (
                            <SkillItem key={skill} skill={skill} />
                        ))}
                    </ul>
                </motion.article>
            ))}
        </div>
    </>
);

export default SectionWrapper(Skills, "skills");
