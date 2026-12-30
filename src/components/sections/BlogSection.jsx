import { Link } from "react-router-dom";
import { blogPosts } from "../../data/blogData";
import SectionHeading from "../ui/SectionHeading";

const BlogSection = () => {
    const [featuredPost, ...otherPosts] = blogPosts.slice(0, 3);

    return (
        <section id="blog" className="relative mx-auto max-w-7xl scroll-mt-24 px-6 py-16 sm:px-16 sm:py-20">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <SectionHeading
                    eyebrow="Blog"
                    title="Ideas on design and development."
                    description="Notes from the work of making digital products clearer and more useful."
                    className="max-w-3xl"
                />
                <Link
                    to="/blog"
                    className="inline-flex shrink-0 items-center gap-2 pb-1 text-sm font-bold text-[var(--accent)] transition-colors hover:text-[var(--accent-coral)]"
                >
                    All articles <span aria-hidden="true">→</span>
                </Link>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
                {featuredPost && (
                    <article className="flex flex-col rounded-2xl border border-[var(--black-100)] bg-tertiary/90 p-6 sm:p-8">
                        <div className="flex items-center gap-3 text-xs font-semibold text-[var(--accent)]">
                            <span>{featuredPost.category}</span>
                            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[var(--accent-coral)]" />
                            <span>{featuredPost.readTime}</span>
                        </div>
                        <h3 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-white-100 sm:text-4xl">
                            {featuredPost.title}
                        </h3>
                        <p className="mt-4 max-w-2xl text-sm leading-7 text-secondary">
                            {featuredPost.excerpt}
                        </p>
                        <div className="mt-auto flex items-center justify-between gap-4 pt-8 text-xs text-secondary">
                            <time>{featuredPost.date}</time>
                            <Link
                                to={`/blog/${featuredPost.id}`}
                                className="font-bold text-[var(--accent)] transition-colors hover:text-[var(--accent-coral)]"
                            >
                                Read article <span aria-hidden="true">→</span>
                            </Link>
                        </div>
                    </article>
                )}

                <div className="grid gap-4">
                    {otherPosts.map((post) => (
                        <article
                            key={post.id}
                            className="rounded-2xl border border-[var(--black-100)] bg-tertiary/70 p-5 transition-colors hover:border-[var(--accent)] sm:p-6"
                        >
                            <div className="flex items-center gap-3 text-xs text-secondary">
                                <span className="font-semibold text-[var(--accent)]">{post.category}</span>
                                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[var(--accent-coral)]" />
                                <span>{post.readTime}</span>
                            </div>
                            <h3 className="mt-3 text-lg font-bold leading-snug text-white-100">{post.title}</h3>
                            <p className="mt-2 line-clamp-2 text-sm leading-6 text-secondary">{post.excerpt}</p>
                            <Link
                                to={`/blog/${post.id}`}
                                className="mt-4 inline-block text-xs font-bold text-[var(--accent)] transition-colors hover:text-[var(--accent-coral)]"
                            >
                                Read article <span aria-hidden="true">→</span>
                            </Link>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BlogSection;
