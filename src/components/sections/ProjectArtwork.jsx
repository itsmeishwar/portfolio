const ProjectArtwork = ({ project }) => (
    <div className="aspect-[1.45] w-full overflow-hidden bg-[var(--black-200)]">
        <img
            src={project.photo.src}
            alt={project.photo.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
    </div>
);

export default ProjectArtwork;
