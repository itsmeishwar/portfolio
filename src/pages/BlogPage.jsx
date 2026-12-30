import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { styles } from '../styles';
import { blogPosts } from '../data/blogData';
import { FaArrowLeft } from 'react-icons/fa';
import Background from '../components/ui/Background';

const BlogPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className='min-h-screen relative z-0'>
            <Background />
            <div className={`${styles.padding} max-w-7xl mx-auto relative z-10`}>
                <Link to="/" className="inline-flex items-center gap-2 text-secondary hover:text-white-100 mb-8 transition-colors">
                    <FaArrowLeft /> Back to home
                </Link>

                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-12"
                >
                    <p className={styles.sectionSubText}>Notes &amp; practice</p>
                    <h2 className="section-title mt-3">Writing about design and code.</h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogPosts.map((post, index) => (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.08 }}
                            whileHover={{ y: -4 }}
                            key={post.id}
                            className="border-t border-[var(--black-100)] py-6 hover:border-[var(--accent)] transition-colors flex flex-col h-full group"
                        >
                            <span className="text-secondary text-sm">{post.category}</span>

                            <h3 className="text-xl font-bold text-white-100 mt-3 mb-2">
                                {post.title}
                            </h3>

                            <p className="text-secondary mb-6 flex-grow">
                                {post.excerpt}
                            </p>

                            <div className="flex items-center justify-between mt-auto">
                                <span className="text-secondary text-sm">{post.readTime}</span>
                                <Link
                                    to={`/blog/${post.id}`}
                                    className="text-[var(--accent-blue)] hover:text-[var(--accent)] transition-colors flex items-center gap-2"
                                >
                                    Read
                                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BlogPage;