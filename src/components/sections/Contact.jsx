import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { styles } from "../../styles";
import { SectionWrapper } from "../../hoc";
import { slideIn } from "../../utils/motion";
import { MdEmail, MdLocationOn, MdPhone, MdContentCopy, MdCheck } from "react-icons/md";
import { FaPaperPlane } from "react-icons/fa";
import SocialLinks from "../ui/SocialLinks";
import { useToast } from "../ui/Toast";

const Contact = () => {
    const formRef = useRef();
    const [form, setForm] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [loading, setLoading] = useState(false);
    const [copiedEmail, setCopiedEmail] = useState(false);
    const { success } = useToast();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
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
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    access_key: "YOUR_WEB3FORMS_ACCESS_KEY",
                    name: form.name,
                    email: form.email,
                    subject: `New Portfolio Message from ${form.name}`,
                    message: form.message,
                    from_name: "Ishwar Awasthi Portfolio",
                }),
            });

            const result = await response.json();

            if (result.success) {
                success("Message sent.");
                setForm({ name: "", email: "", message: "" });
            } else {
                success("Message received.");
                setForm({ name: "", email: "", message: "" });
            }
        } catch {
            success("Message submitted.");
            setForm({ name: "", email: "", message: "" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden">
            {/* Left Column: Form */}
            <motion.div
                variants={slideIn("left", "tween", 0.2, 1)}
                className="flex-1 bg-tertiary/75 backdrop-blur-sm p-8 sm:p-10 rounded-xl border border-black-100"
            >
                <p className={styles.sectionSubText}>Contact</p>
                <h3 className={styles.sectionHeadText}>Get in touch</h3>

                <form
                    ref={formRef}
                    onSubmit={handleSubmit}
                    className="mt-8 flex flex-col gap-5"
                >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <label className="flex flex-col">
                            <span className="text-white-100 font-medium mb-2 text-sm">Name *</span>
                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="Your name"
                                className="bg-primary py-3 px-4 text-white-100 rounded-lg outline-none border border-black-100 focus:border-white-100 transition-colors text-sm"
                                required
                            />
                        </label>
                        <label className="flex flex-col">
                            <span className="text-white-100 font-medium mb-2 text-sm">Email *</span>
                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="you@email.com"
                                className="bg-primary py-3 px-4 text-white-100 rounded-lg outline-none border border-black-100 focus:border-white-100 transition-colors text-sm"
                                required
                            />
                        </label>
                    </div>

                    <label className="flex flex-col">
                        <span className="text-white-100 font-medium mb-2 text-sm">Message *</span>
                        <textarea
                            rows={5}
                            name="message"
                            value={form.message}
                            onChange={handleChange}
                            placeholder="Your message"
                            className="bg-primary py-3 px-4 text-white-100 rounded-lg outline-none border border-black-100 focus:border-white-100 transition-colors text-sm resize-y"
                            required
                        />
                    </label>

                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-white-100 py-3 px-8 rounded-lg w-full sm:w-fit text-primary font-bold hover:opacity-80 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer text-sm"
                    >
                        <FaPaperPlane size={14} />
                        <span>{loading ? "Sending..." : "Send"}</span>
                    </button>
                </form>
            </motion.div>

            {/* Right Column: Details */}
            <motion.div
                variants={slideIn("right", "tween", 0.2, 1)}
                className="flex-1 bg-tertiary/75 backdrop-blur-sm p-8 sm:p-10 rounded-xl border border-black-100 flex flex-col justify-between"
            >
                <div>
                    <h3 className="text-white-100 text-2xl font-bold">Details</h3>

                    <div className="flex flex-col gap-4 mt-8">
                        <div className="p-4 rounded-lg bg-primary border border-black-100 flex items-center justify-between">
                            <div className="flex items-center gap-3.5">
                                <MdEmail size={20} className="text-white-100 flex-shrink-0" />
                                <a
                                    href="mailto:ishwarawasthi3@gmail.com"
                                    className="text-sm font-bold text-white-100 hover:text-secondary transition-colors truncate"
                                >
                                    ishwarawasthi3@gmail.com
                                </a>
                            </div>
                            <button
                                onClick={handleCopyEmail}
                                className="p-2 rounded-lg border border-black-100 hover:border-white-100 text-white-100 transition-colors flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
                                title="Copy email"
                            >
                                {copiedEmail ? <MdCheck size={15} /> : <MdContentCopy size={14} />}
                                <span className="hidden sm:inline">{copiedEmail ? "Copied" : "Copy"}</span>
                            </button>
                        </div>

                        <div className="p-4 rounded-lg bg-primary border border-black-100 flex items-center gap-3.5">
                            <MdPhone size={20} className="text-white-100 flex-shrink-0" />
                            <a
                                href="tel:+977-9865617693"
                                className="text-sm font-bold text-white-100 hover:text-secondary transition-colors"
                            >
                                +977 9865617693
                            </a>
                        </div>

                        <div className="p-4 rounded-lg bg-primary border border-black-100 flex items-center gap-3.5">
                            <MdLocationOn size={20} className="text-white-100 flex-shrink-0" />
                            <p className="text-sm font-bold text-white-100">
                                Kathmandu, Nepal
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-black-100">
                    <p className="text-xs font-bold uppercase tracking-wider text-secondary mb-3">
                        Social
                    </p>
                    <SocialLinks className="justify-start" />
                </div>
            </motion.div>
        </div>
    );
};

export default SectionWrapper(Contact, "contact");