import React from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../../data/blogData';

const BlogSection = () => {
    // Take only the first 3 posts for the homepage section
    const displayedPosts = blogPosts.slice(0, 3);

    return (
        <section id="blog" className="relative py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="mb-12">
                    <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider">Blog</p>
                    <h2 className="text-white-100 font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]">
                        Recent posts
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {displayedPosts.map((post) => (
                        <div
                            key={post.id}
                            className="bg-tertiary/75 backdrop-blur-sm rounded-xl p-6 border border-black-100 hover:border-white-100 transition-all duration-300 hover:-translate-y-1 flex flex-col h-full group"
                        >
                            <span className="text-secondary text-sm">{post.category}</span>

                            <h3 className="text-xl font-bold text-white-100 mt-3 mb-2">
                                {post.title}
                            </h3>

                            <p className="text-secondary mb-6 line-clamp-2 flex-1">
                                {post.excerpt}
                            </p>

                            <div className="flex items-center justify-between">
                                <span className="text-secondary text-sm">{post.readTime}</span>
                                <Link
                                    to={`/blog/${post.id}`}
                                    className="text-white-100 hover:text-secondary transition-colors flex items-center gap-2 font-medium"
                                >
                                    Read
                                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12">
                    <Link
                        to="/blog"
                        className="inline-flex items-center gap-2 border border-white-100 text-white-100 hover:bg-white-100 hover:text-primary px-8 py-3 rounded-lg font-medium transition-colors"
                    >
                        All posts
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default BlogSection;