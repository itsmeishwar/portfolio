import { useState } from "react";
import { motion } from "framer-motion";
import { FaPaperPlane } from "react-icons/fa";
import { MdCheck, MdContentCopy, MdEmail, MdPhone } from "react-icons/md";

import { SectionWrapper } from "../../hoc";
import { useToast } from "../ui/Toast";
import SectionHeading from "../ui/SectionHeading";
import SocialLinks from "../ui/SocialLinks";

const emailAddress = "ishwarawasthi3@gmail.com";

const Contact = () => {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [copiedEmail, setCopiedEmail] = useState(false);
    const { success, error } = useToast();

    const handleChange = (event) => {
        const { name, value } = event.target;
        setForm((current) => ({ ...current, [name]: value }));
    };

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(emailAddress);
            setCopiedEmail(true);
            success("Email address copied.");
            window.setTimeout(() => setCopiedEmail(false), 2500);
        } catch {
            error(`Clipboard access is unavailable. Email: ${emailAddress}`);
        }
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
        const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
        window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
        success("Your email app is opening with the message.");
    };

    return (
        <>
            <SectionHeading
                eyebrow="Contact"
                title="Let’s talk about what you’re making."
                description="Have a project, a question, or an opportunity in mind? Send a note and I’ll get back to you."
            />

            <div className="mt-10 grid gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)]">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45 }}
                    className="rounded-2xl border border-[var(--black-100)] bg-tertiary/95 p-6 sm:p-9"
                >
                    <h3 className="text-lg font-bold text-white-100">Send a message</h3>
                    <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
                        <div className="grid gap-5 sm:grid-cols-2">
                            <label className="flex flex-col gap-2 text-sm font-semibold text-white-100">
                                Name
                                <input
                                    type="text"
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder="Your name"
                                    autoComplete="name"
                                    className="rounded-xl border border-[var(--black-100)] bg-primary px-4 py-3.5 text-sm font-normal text-white-100 outline-none transition-colors placeholder:text-secondary/70 focus:border-[var(--accent)]"
                                    required
                                />
                            </label>
                            <label className="flex flex-col gap-2 text-sm font-semibold text-white-100">
                                Email
                                <input
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="you@email.com"
                                    autoComplete="email"
                                    className="rounded-xl border border-[var(--black-100)] bg-primary px-4 py-3.5 text-sm font-normal text-white-100 outline-none transition-colors placeholder:text-secondary/70 focus:border-[var(--accent)]"
                                    required
                                />
                            </label>
                        </div>
                        <label className="flex flex-col gap-2 text-sm font-semibold text-white-100">
                            Message
                            <textarea
                                rows={5}
                                name="message"
                                value={form.message}
                                onChange={handleChange}
                                placeholder="What would you like to work on?"
                                className="resize-y rounded-xl border border-[var(--black-100)] bg-primary px-4 py-3.5 text-sm font-normal leading-6 text-white-100 outline-none transition-colors placeholder:text-secondary/70 focus:border-[var(--accent)]"
                                required
                            />
                        </label>
                        <button
                            type="submit"
                            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[var(--accent-blue)] sm:w-fit"
                        >
                            <FaPaperPlane size={13} />
                            Open email app
                        </button>
                    </form>
                </motion.div>

                <motion.aside
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: 0.08 }}
                    className="flex flex-col rounded-2xl border border-[var(--black-100)] bg-tertiary/95 p-6 sm:p-9"
                >
                    <div>
                        <p className="section-kicker">Based in</p>
                        <h3 className="mt-2 font-display text-3xl text-white-100">Kathmandu, Nepal</h3>
                    </div>

                    <div className="mt-8 divide-y divide-[var(--black-100)] border-y border-[var(--black-100)]">
                        <div className="flex items-center justify-between gap-3 py-5">
                            <div className="flex min-w-0 items-center gap-3">
                                <MdEmail size={20} className="shrink-0 text-[var(--accent)]" />
                                <a
                                    href={`mailto:${emailAddress}`}
                                    className="truncate text-sm font-semibold text-white-100 transition-colors hover:text-[var(--accent)]"
                                >
                                    {emailAddress}
                                </a>
                            </div>
                            <button
                                type="button"
                                onClick={handleCopyEmail}
                                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--black-100)] px-3 py-2 text-xs font-semibold text-secondary transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                                aria-label="Copy email address"
                            >
                                {copiedEmail ? <MdCheck size={15} /> : <MdContentCopy size={14} />}
                                <span>{copiedEmail ? "Copied" : "Copy"}</span>
                            </button>
                        </div>
                        <div className="flex items-center gap-3 py-5">
                            <MdPhone size={20} className="shrink-0 text-[var(--accent)]" />
                            <a
                                href="tel:+9779865617693"
                                className="text-sm font-semibold text-white-100 transition-colors hover:text-[var(--accent)]"
                            >
                                +977 9865617693
                            </a>
                        </div>
                    </div>

                    <div className="mt-auto pt-8">
                        <p className="section-kicker mb-4">Find me online</p>
                        <SocialLinks className="justify-start" />
                    </div>
                </motion.aside>
            </div>
        </>
    );
};

export default SectionWrapper(Contact, "contact");
