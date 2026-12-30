import { motion } from "framer-motion";

import SectionHeading from "../ui/SectionHeading";
import { SectionWrapper } from "../../hoc";

const approach = [
    {
        number: "01",
        title: "Understand the flow",
        description: "Start with what people need to do and where they need help.",
    },
    {
        number: "02",
        title: "Design with intent",
        description: "Use clear hierarchy and considered details to make each screen easier to use.",
    },
    {
        number: "03",
        title: "Build and refine",
        description: "Bring the design into a responsive interface and improve it through review.",
    },
];

const About = () => (
    <>
        <SectionHeading
            eyebrow="About"
            title="Thoughtful product design, built for the real world."
            description="I work across UI/UX design and front-end development, shaping product flows in Figma and bringing responsive interfaces to life with developers."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-3">
            {approach.map((item, index) => (
                <motion.article
                    key={item.number}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                    className="rounded-2xl border border-[var(--black-100)] bg-tertiary/80 p-6 sm:p-7"
                >
                    <span className="font-display text-xl text-[var(--accent-coral)]">
                        {item.number}
                    </span>
                    <h3 className="mt-5 text-lg font-bold text-white-100">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-secondary">{item.description}</p>
                </motion.article>
            ))}
        </div>
    </>
);

export default SectionWrapper(About, "about");
