import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Twitter, Linkedin } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

const Hero = () => {
    const { settings } = useSettings();
    const [text, setText] = useState('');
    const fullText = "<Code With Shai/>";

    useEffect(() => {
        let currentIndex = 0;
        let isDeleting = false;
        let timeoutId;

        const typeLoop = () => {
            if (!isDeleting && currentIndex <= fullText.length) {
                setText(fullText.slice(0, currentIndex));
                currentIndex++;
                timeoutId = setTimeout(typeLoop, 150);
            } else if (!isDeleting && currentIndex > fullText.length) {
                isDeleting = true;
                timeoutId = setTimeout(typeLoop, 2000); // Pause at end
            } else if (isDeleting && currentIndex > 0) {
                setText(fullText.slice(0, currentIndex - 1));
                currentIndex--;
                timeoutId = setTimeout(typeLoop, 100); // Backspace speed
            } else if (isDeleting && currentIndex === 0) {
                isDeleting = false;
                timeoutId = setTimeout(typeLoop, 500); // Pause before re-typing
            }
        };

        timeoutId = setTimeout(typeLoop, 150);
        return () => clearTimeout(timeoutId);
    }, []);

    return (
        <section id="home" className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-[#fbfbfd]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col items-center text-center mt-[-5vh]">

                <motion.h1
                    className="text-5xl md:text-7xl lg:text-[80px] font-bold tracking-tighter text-[#1d1d1f] mb-6 leading-[1.05]"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    {/* Typing sequence with blue brackets and italicized text based on final state */}
                    <span className="text-[#0066cc]">{text.length > 0 ? text[0] : ''}</span>
                    {text.slice(1, 10)}
                    <span className="font-medium text-[#86868b] italic">{text.slice(10, 14)}</span>
                    {text.slice(14, 15)}
                    <span className="text-[#0066cc]">{text.slice(15)}</span>
                    <motion.span
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                        className="inline-block w-[4px] h-[60px] md:h-[80px] bg-[#0066cc] ml-2 align-middle"
                    />
                </motion.h1>

                <motion.p
                    className="text-[21px] md:text-[24px] text-[#86868b] max-w-3xl mx-auto mb-12 leading-[1.4] tracking-tight font-medium"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    Crafting clean, scalable web and mobile applications that solve real-world problems. Let's turn your vision into an exceptional product.
                </motion.p>

                <motion.div
                    className="flex gap-4 justify-center items-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
                >
                    <a href="/#projects" className="group rounded-full bg-[#1d1d1f] text-white px-6 py-3 text-[15px] font-medium hover:bg-[#000000] hover:scale-[1.02] transition-all flex items-center gap-2">
                        View Projects
                    </a>
                    <a href="/#contact" className="group rounded-full bg-transparent text-[#0066cc] border border-[#d2d2d7] px-6 py-3 text-[15px] font-medium hover:bg-[#0066cc] hover:border-[#0066cc] hover:text-white transition-all">
                        Contact Me
                        <span className="inline-block group-hover:translate-x-1 transition-transform ml-1">›</span>
                    </a>
                </motion.div>

                {/* Social Icons */}
                <motion.div
                    className="flex justify-center items-center gap-6 mt-12"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
                >
                    {settings?.github && (
                        <a href={settings.github} target="_blank" rel="noopener noreferrer" className="text-[#86868b] hover:text-[#1d1d1f] hover:-translate-y-1 transition-all">
                            <Github size={24} />
                        </a>
                    )}
                    {settings?.twitter && (
                        <a href={settings.twitter} target="_blank" rel="noopener noreferrer" className="text-[#86868b] hover:text-[#1da1f2] hover:-translate-y-1 transition-all">
                            <Twitter size={24} />
                        </a>
                    )}
                    {settings?.linkedin && (
                        <a href={settings.linkedin} target="_blank" rel="noopener noreferrer" className="text-[#86868b] hover:text-[#0077b5] hover:-translate-y-1 transition-all">
                            <Linkedin size={24} />
                        </a>
                    )}
                </motion.div>
            </div>

            {/* Super subtle background gradient at bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#f5f5f7]/50 to-transparent pointer-events-none"></div>
        </section>
    );
};

export default Hero;
