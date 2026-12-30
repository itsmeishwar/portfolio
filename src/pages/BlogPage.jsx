import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import { blogPosts } from "../data/blogData";
import Background from "../components/ui/Background";
import Footer from "../components/ui/Footer";
import Navbar from "../components/ui/Navbar";
import SectionHeading from "../components/ui/SectionHeading";

const BlogPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="relative z-0 min-h-screen">
            <Background />
            <Navbar />
            <main id="top" className="relative z-10 mx-auto max-w-7xl px-6 pb-20 pt-32 sm:px-16 sm:pt-36">
                <SectionHeading
                    eyebrow="Blog"
                    title="Writing on design and development."
                    description="Practical notes from building interfaces, shaping product flows, and learning along the way."
                    className="max-w-3xl"
                />

                <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {blogPosts.map((post, index) => (
                        <motion.article
                            key={post.id}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.07 }}
                            className="flex h-full flex-col rounded-2xl border border-[var(--black-100)] bg-tertiary/90 p-6 sm:p-7"
                        >
                            <div className="flex items-center justify-between gap-4">
                                <span className="rounded-full bg-[var(--black-200)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)]">
                                    {post.category}
                                </span>
                                <span className="font-display text-xl text-[var(--accent-coral)]">
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                            </div>
                            <h2 className="mt-6 font-display text-2xl leading-tight text-white-100">
                                {post.title}
                            </h2>
                            <p className="mt-3 flex-1 text-sm leading-7 text-secondary">
                                {post.excerpt}
                            </p>
                            <div className="mt-7 flex items-center justify-between gap-4 border-t border-[var(--black-100)] pt-4 text-xs text-secondary">
                                <div className="flex flex-col gap-1">
                                    <time>{post.date}</time>
                                    <span>{post.readTime}</span>
                                </div>
                                <Link
                                    to={`/blog/${post.id}`}
                                    className="inline-flex items-center gap-2 font-bold text-[var(--accent)] transition-colors hover:text-[var(--accent-coral)]"
                                >
                                    Read article <span aria-hidden="true">→</span>
                                </Link>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default BlogPage;
