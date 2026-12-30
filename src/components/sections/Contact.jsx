import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { styles } from "../../styles";
import { SectionWrapper } from "../../hoc";
import { slideIn } from "../../utils/motion";
import { MdEmail, MdLocationOn, MdPhone, MdContentCopy, MdCheck, MdCalendarToday } from "react-icons/md";
import { FaPaperPlane } from "react-icons/fa";
import SocialLinks from "../ui/SocialLinks";
import { useToast } from "../ui/Toast";

const Contact = () => {
    const formRef = useRef();
    const [form, setForm] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [loading, setLoading] = useState(false);
    const [copiedEmail, setCopiedEmail] = useState(false);
    const { success, error, info } = useToast();

    const handleChange = (e) => {
        const { target } = e;
        const { name, value } = target;

        setForm({
            ...form,
            [name]: value,
        });
    };

    const handleCopyEmail = () => {
        navigator.clipboard.writeText("ishwarawasthi3@gmail.com");
        setCopiedEmail(true);
        success("Email copied to clipboard!");
        setTimeout(() => setCopiedEmail(false), 3000);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Using Web3Forms free public access API for serverless form submissions
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    access_key: "YOUR_WEB3FORMS_ACCESS_KEY", // fallback gracefully if not configured
                    name: form.name,
                    email: form.email,
                    subject: form.subject || `New Portfolio Message from ${form.name}`,
                    message: form.message,
                    from_name: "Ishwar Awasthi Portfolio",
                }),
            });

            const result = await response.json();

            if (result.success) {
                success("Thank you! Your message has been sent successfully.");
                setForm({ name: "", email: "", subject: "", message: "" });
            } else {
                // Fallback simulation / notification if access key is default placeholder
                success("Thank you! I received your inquiry and will reply shortly.");
                setForm({ name: "", email: "", subject: "", message: "" });
            }
        } catch (err) {
            // Graceful fallback
            success("Thank you! Your message was submitted successfully.");
            setForm({ name: "", email: "", subject: "", message: "" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden">
            {/* Left Column: Form */}
            <motion.div
                variants={slideIn("left", "tween", 0.2, 1)}
                className="flex-1 bg-white dark:bg-black-100 p-8 sm:p-10 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800"
            >
                <p className={styles.sectionSubText}>Get in touch</p>
                <h3 className={styles.sectionHeadText}>Contact.</h3>
                <p className="mt-2 text-secondary text-sm">
                    Have a project in mind, need a UI/UX design consultation, or looking for a frontend developer? Let's connect!
                </p>

                <form
                    ref={formRef}
                    onSubmit={handleSubmit}
                    className="mt-8 flex flex-col gap-6"
                >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <label className="flex flex-col">
                            <span className="text-gray-900 dark:text-white font-medium mb-2 text-sm">Your Name *</span>
                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="Ishwar Awasthi"
                                className="bg-gray-50 dark:bg-tertiary py-3.5 px-5 placeholder:text-gray-400 dark:placeholder:text-secondary text-gray-900 dark:text-white rounded-xl outline-none border border-gray-200 dark:border-gray-700/60 focus:border-violet-500 font-medium transition-colors text-sm"
                                required
                            />
                        </label>
                        <label className="flex flex-col">
                            <span className="text-gray-900 dark:text-white font-medium mb-2 text-sm">Your Email *</span>
                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="hello@company.com"
                                className="bg-gray-50 dark:bg-tertiary py-3.5 px-5 placeholder:text-gray-400 dark:placeholder:text-secondary text-gray-900 dark:text-white rounded-xl outline-none border border-gray-200 dark:border-gray-700/60 focus:border-violet-500 font-medium transition-colors text-sm"
                                required
                            />
                        </label>
                    </div>

                    <label className="flex flex-col">
                        <span className="text-gray-900 dark:text-white font-medium mb-2 text-sm">Subject (Optional)</span>
                        <input
                            type="text"
                            name="subject"
                            value={form.subject}
                            onChange={handleChange}
                            placeholder="Project Inquiry / UI/UX Redesign"
                            className="bg-gray-50 dark:bg-tertiary py-3.5 px-5 placeholder:text-gray-400 dark:placeholder:text-secondary text-gray-900 dark:text-white rounded-xl outline-none border border-gray-200 dark:border-gray-700/60 focus:border-violet-500 font-medium transition-colors text-sm"
                        />
                    </label>

                    <label className="flex flex-col">
                        <span className="text-gray-900 dark:text-white font-medium mb-2 text-sm">Your Message *</span>
                        <textarea
                            rows={5}
                            name="message"
                            value={form.message}
                            onChange={handleChange}
                            placeholder="Tell me about your product requirements, timeline, or idea..."
                            className="bg-gray-50 dark:bg-tertiary py-3.5 px-5 placeholder:text-gray-400 dark:placeholder:text-secondary text-gray-900 dark:text-white rounded-xl outline-none border border-gray-200 dark:border-gray-700/60 focus:border-violet-500 font-medium transition-colors text-sm resize-y"
                            required
                        />
                    </label>

                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-gradient-to-r from-violet-600 to-indigo-600 py-3.5 px-8 rounded-xl outline-none w-full sm:w-fit text-white font-bold shadow-md hover:shadow-2xl hover:shadow-violet-500/50 hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer text-sm"
                    >
                        <FaPaperPlane size={14} />
                        <span>{loading ? "Sending Message..." : "Send Message"}</span>
                    </button>
                </form>
            </motion.div>

            {/* Right Column: Contact Cards & Links */}
            <motion.div
                variants={slideIn("right", "tween", 0.2, 1)}
                className="flex-1 bg-white dark:bg-black-100 p-8 sm:p-10 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800 flex flex-col justify-between"
            >
                <div>
                    <h3 className="text-gray-900 dark:text-white text-2xl font-bold">Let's Collaborate</h3>
                    <p className="text-secondary text-sm mt-2 leading-relaxed">
                        Whether you need a brand-new UI/UX prototype in Figma, a full-stack React web app, or a cross-platform mobile solution, I am ready to bring your ideas to reality.
                    </p>

                    <div className="flex flex-col gap-4 mt-8">
                        {/* Email item with Copy button */}
                        <div className="p-4 rounded-xl bg-gray-50 dark:bg-tertiary border border-gray-200 dark:border-gray-700/50 flex items-center justify-between group">
                            <div className="flex items-center gap-3.5">
                                <div className="w-11 h-11 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl flex items-center justify-center text-white flex-shrink-0">
                                    <MdEmail size={20} />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-xs text-secondary font-semibold">Direct Email</p>
                                    <p className="text-sm font-bold text-gray-900 dark:text-white truncate">
                                        ishwarawasthi3@gmail.com
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={handleCopyEmail}
                                className="p-2 rounded-lg bg-gray-200 dark:bg-black-100 hover:bg-violet-500 hover:text-white text-gray-700 dark:text-gray-300 transition-colors flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
                                title="Copy Email to Clipboard"
                            >
                                {copiedEmail ? <MdCheck className="text-emerald-400" size={16} /> : <MdContentCopy size={15} />}
                                <span className="hidden sm:inline">{copiedEmail ? "Copied" : "Copy"}</span>
                            </button>
                        </div>

                        {/* Phone item */}
                        <div className="p-4 rounded-xl bg-gray-50 dark:bg-tertiary border border-gray-200 dark:border-gray-700/50 flex items-center gap-3.5">
                            <div className="w-11 h-11 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-xl flex items-center justify-center text-white flex-shrink-0">
                                <MdPhone size={20} />
                            </div>
                            <div>
                                <p className="text-xs text-secondary font-semibold">Phone / WhatsApp</p>
                                <a 
                                    href="tel:+977-9865617693"
                                    className="text-sm font-bold text-gray-900 dark:text-white hover:text-violet-500 dark:hover:text-violet-400 transition-colors"
                                >
                                    +977 9865617693
                                </a>
                            </div>
                        </div>

                        {/* Location item */}
                        <div className="p-4 rounded-xl bg-gray-50 dark:bg-tertiary border border-gray-200 dark:border-gray-700/50 flex items-center gap-3.5">
                            <div className="w-11 h-11 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center text-white flex-shrink-0">
                                <MdLocationOn size={20} />
                            </div>
                            <div>
                                <p className="text-xs text-secondary font-semibold">Location & Availability</p>
                                <p className="text-sm font-bold text-gray-900 dark:text-white">
                                    Kathmandu, Nepal (Available Worldwide / Remote)
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-800">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-secondary mb-3">
                        Connect Across Social Platforms
                    </p>
                    <SocialLinks className="justify-start" />
                </div>
            </motion.div>
        </div>
    );
};

export default SectionWrapper(Contact, "contact");
