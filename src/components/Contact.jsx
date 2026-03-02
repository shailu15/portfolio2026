import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
        alert("Thanks for reaching out! I'll get back to you soon.");
        setFormData({ name: '', email: '', message: '' });
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <section id="contact" className="py-32 bg-[#ffffff] border-t border-[#f5f5f7]">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <h2 className="text-[40px] md:text-[56px] font-semibold text-[#1d1d1f] tracking-tight leading-tight mb-4">Start a conversation.</h2>
                        <p className="text-[21px] text-[#86868b] font-medium leading-[1.381002381]">
                            Have a project in mind? Let's talk about it.
                        </p>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="bg-[#fbfbfd] rounded-[32px] p-8 md:p-12 border border-[#d2d2d7]/50 shadow-sm"
                >
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="name" className="block text-[13px] font-semibold text-[#1d1d1f] mb-2 px-1">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-white border border-[#d2d2d7] rounded-2xl px-5 py-4 text-[17px] text-[#1d1d1f] placeholder-[#86868b] focus:outline-none focus:ring-[3px] focus:ring-[#0066cc]/20 focus:border-[#0066cc] outline-none transition-all shadow-sm"
                                    placeholder="Jane Doe"
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-[13px] font-semibold text-[#1d1d1f] mb-2 px-1">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-white border border-[#d2d2d7] rounded-2xl px-5 py-4 text-[17px] text-[#1d1d1f] placeholder-[#86868b] focus:outline-none focus:ring-[3px] focus:ring-[#0066cc]/20 focus:border-[#0066cc] outline-none transition-all shadow-sm"
                                    placeholder="jane@example.com"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="message" className="block text-[13px] font-semibold text-[#1d1d1f] mb-2 px-1">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows={4}
                                className="w-full bg-white border border-[#d2d2d7] rounded-2xl px-5 py-4 text-[17px] text-[#1d1d1f] placeholder-[#86868b] focus:outline-none focus:ring-[3px] focus:ring-[#0066cc]/20 focus:border-[#0066cc] outline-none transition-all resize-none shadow-sm"
                                placeholder="Tell me about your project..."
                            />
                        </div>

                        <div className="pt-4 flex justify-between items-center">
                            <p className="text-[13px] text-[#86868b] font-medium hidden sm:block">
                                I typically reply within 24 hours.
                            </p>
                            <button
                                type="submit"
                                className="w-full sm:w-auto bg-[#0066cc] text-white font-medium py-3 px-8 text-[15px] rounded-full hover:bg-[#0071e3] transition-colors focus:ring-4 focus:ring-[#0066cc]/30 outline-none"
                            >
                                Send Message
                            </button>
                        </div>
                    </form>
                </motion.div>

            </div>
        </section>
    );
};

export default Contact;
