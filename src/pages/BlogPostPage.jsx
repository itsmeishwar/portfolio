import React, { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { styles } from '../styles';
import { blogPosts } from '../data/blogData';
import { FaArrowLeft } from 'react-icons/fa';
import Background from '../components/ui/Background';

const BlogPostPage = () => {
    const { id } = useParams();
    const post = blogPosts.find((item) => String(item.id) === id);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!post) {
        return <Navigate to="/blog" replace />;
    }

    return (
        <div className='min-h-screen relative z-0 pb-20'>
            <Background />
            <div className={`${styles.padding} max-w-4xl mx-auto relative z-10`}>
                <Link to="/blog" className="inline-flex items-center gap-2 text-secondary hover:text-white-100 mb-8 transition-colors">
                    <FaArrowLeft /> Back to blog
                </Link>

                <motion.article
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <div className="flex flex-wrap gap-4 mb-6 text-secondary text-sm">
                        <span>{post.category}</span>
                        <span>{post.date}</span>
                        <span>{post.readTime}</span>
                    </div>

                    <h1 className="text-white-100 font-black text-3xl md:text-5xl mb-8 leading-tight">
                        {post.title}
                    </h1>

                    <div className="rounded-xl border border-black-100 bg-tertiary/90 p-6 sm:p-8 text-secondary text-[17px] leading-relaxed space-y-6">
                        {post.content.map((block, index) => (
                            block.type === "heading" ? (
                                <h2
                                    key={`${block.type}-${index}`}
                                    className="text-white-100 text-xl font-bold mt-8 mb-2"
                                >
                                    {block.text}
                                </h2>
                            ) : (
                                <p key={`${block.type}-${index}`}>{block.text}</p>
                            )
                        ))}
                    </div>
                </motion.article>

                <div className="mt-16 pt-8 border-t border-black-100">
                    <h3 className="text-white-100 text-xl font-bold mb-6">Read next</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {blogPosts
                            .filter(p => p.id !== post.id)
                            .slice(0, 2)
                            .map(relatedPost => (
                                <Link key={relatedPost.id} to={`/blog/${relatedPost.id}`} className="block group">
                                    <div className="bg-tertiary/80 backdrop-blur-sm rounded-xl p-5 border border-black-100 hover:border-white-100 transition-colors">
                                        <h4 className="text-white-100 font-bold mb-2">{relatedPost.title}</h4>
                                        <p className="text-secondary text-sm line-clamp-2">{relatedPost.excerpt}</p>
                                    </div>
                                </Link>
                            ))
                        }
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BlogPostPage;