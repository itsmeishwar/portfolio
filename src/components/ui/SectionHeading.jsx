import { styles } from "../../styles";

const SectionHeading = ({
    eyebrow,
    title,
    description,
    as: Heading = "h2",
    className = "",
}) => (
    <div className={`section-heading ${className}`.trim()}>
        <p className={styles.sectionSubText}>{eyebrow}</p>
        <Heading className="section-title mt-3">{title}</Heading>
        {description && (
            <p className="section-description mt-4">{description}</p>
        )}
    </div>
);

export default SectionHeading;
