import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowLeft } from "react-icons/fa";

import { blogPosts } from "../data/blogData";
import Background from "../components/ui/Background";
import Footer from "../components/ui/Footer";
import Navbar from "../components/ui/Navbar";
import SectionHeading from "../components/ui/SectionHeading";

const BlogPostPage = () => {
    const { id } = useParams();
    const post = blogPosts.find((item) => String(item.id) === id);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!post) {
        return <Navigate to="/blog" replace />;
    }

    const relatedPosts = blogPosts.filter((item) => item.id !== post.id).slice(0, 2);

    return (
        <div className="relative z-0 min-h-screen">
            <Background />
            <Navbar />
            <main id="top" className="relative z-10 mx-auto max-w-7xl px-6 pb-20 pt-32 sm:px-16 sm:pt-36">
                <Link
                    to="/blog"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-secondary transition-colors hover:text-[var(--accent)]"
                >
                    <FaArrowLeft size={12} />
                    All articles
                </Link>

                <motion.article
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="mx-auto mt-10 max-w-3xl"
                >
                    <SectionHeading
                        eyebrow={`${post.category} · ${post.readTime}`}
                        title={post.title}
                        description={post.excerpt}
                        as="h1"
                        className="max-w-3xl"
                    />
                    <time className="mt-5 block text-sm text-secondary">{post.date}</time>

                    <div className="mt-8 rounded-2xl border border-[var(--black-100)] bg-tertiary/95 p-6 text-[15px] leading-8 text-secondary sm:p-10">
                        {post.content.map((block, index) => (
                            block.type === "heading" ? (
                                <h2
                                    key={`${block.type}-${index}`}
                                    className="mb-3 mt-9 font-display text-2xl text-white-100 first:mt-0"
                                >
                                    {block.text}
                                </h2>
                            ) : (
                                <p key={`${block.type}-${index}`} className="mt-5 first:mt-0">
                                    {block.text}
                                </p>
                            )
                        ))}
                    </div>
                </motion.article>

                {relatedPosts.length > 0 && (
                    <section className="mx-auto mt-16 max-w-3xl">
                        <div className="flex items-end justify-between gap-5">
                            <div>
                                <p className="section-kicker">Keep reading</p>
                                <h2 className="mt-2 font-display text-3xl text-white-100">More from the blog</h2>
                            </div>
                            <Link to="/blog" className="text-sm font-bold text-[var(--accent)] hover:text-[var(--accent-coral)]">
                                All articles <span aria-hidden="true">→</span>
                            </Link>
                        </div>
                        <div className="mt-5 grid gap-4 sm:grid-cols-2">
                            {relatedPosts.map((relatedPost) => (
                                <Link
                                    key={relatedPost.id}
                                    to={`/blog/${relatedPost.id}`}
                                    className="rounded-2xl border border-[var(--black-100)] bg-tertiary/85 p-5 transition-colors hover:border-[var(--accent)]"
                                >
                                    <span className="text-xs font-semibold text-[var(--accent)]">{relatedPost.category}</span>
                                    <h3 className="mt-2 font-bold leading-snug text-white-100">{relatedPost.title}</h3>
                                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-secondary">{relatedPost.excerpt}</p>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}
            </main>
            <Footer />
        </div>
    );
};

export default BlogPostPage;
