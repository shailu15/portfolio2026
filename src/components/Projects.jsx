import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, Globe } from 'lucide-react';
import { useProjects } from '../context/ProjectContext';

const Projects = () => {
    const [filter, setFilter] = useState('All');
    const { projects } = useProjects();

    const categories = ['All', 'Web Development', 'App Development'];

    const filteredProjects = filter === 'All'
        ? projects
        : projects.filter(project => project.category === filter);

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
        exit: { opacity: 0, scale: 0.95, transition: { duration: 0.3 } }
    };

    return (
        <section id="projects" className="py-24 bg-[#fbfbfd]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <h2 className="text-[40px] md:text-[56px] font-semibold text-[#1d1d1f] tracking-tight leading-tight mb-2">Selected Works.</h2>
                        <p className="text-[21px] text-[#86868b] font-medium">A showcase of recent digital experiences.</p>
                    </motion.div>

                    {/* Enhanced minimal filter pills */}
                    <motion.div
                        className="flex flex-wrap justify-center gap-2 md:gap-3 bg-[#f5f5f7] p-1.5 rounded-3xl md:rounded-full border border-[#d2d2d7]"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        {categories.map((cat, index) => (
                            <button
                                key={index}
                                onClick={() => setFilter(cat)}
                                className={`px-5 py-2.5 rounded-full text-[14px] font-medium transition-all duration-300 ${filter === cat
                                    ? 'bg-white text-[#1d1d1f] shadow-[0_2px_8px_rgba(0,0,0,0.08)]'
                                    : 'bg-transparent text-[#86868b] hover:text-[#1d1d1f]'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </motion.div>
                </div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project) => (
                            <motion.div
                                key={project.id}
                                variants={item}
                                layout
                                className="group relative cursor-pointer"
                            >
                                <div className="block overflow-hidden rounded-[32px] bg-[#f5f5f7] aspect-[4/3] mb-6 relative border border-[#d2d2d7]">
                                    <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 rounded-[32px]"></div>
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] grayscale-[0.2] group-hover:grayscale-0"
                                    />

                                    {/* Floating Action Button */}
                                    <div className="absolute top-6 right-6 w-12 h-12 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 z-20 shadow-sm border border-[#d2d2d7]">
                                        <ArrowUpRight className="text-[#1d1d1f]" size={20} />
                                    </div>
                                </div>

                                <div>
                                    <div className="text-[13px] font-semibold tracking-wider text-[#0066cc] uppercase mb-2">
                                        {project.category}
                                    </div>
                                    <h3 className="text-[28px] font-semibold text-[#1d1d1f] tracking-tight mb-2 group-hover:text-[#0066cc] transition-colors">{project.title}</h3>
                                    <p className="text-[17px] text-[#86868b] leading-[1.47059] font-medium max-w-lg mb-4">{project.description}</p>

                                    {/* Action Links */}
                                    {(project.githubLink || project.websiteLink) && (
                                        <div className="flex items-center gap-3 mt-auto">
                                            {project.githubLink && (
                                                <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[#1d1d1f] transition-colors border border-[#d2d2d7]" title="View Source on GitHub">
                                                    <Github size={18} />
                                                </a>
                                            )}
                                            {project.websiteLink && (
                                                <a href={project.websiteLink} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[#1d1d1f] transition-colors border border-[#d2d2d7]" title="Visit Website">
                                                    <Globe size={18} />
                                                </a>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                <div className="mt-20 text-center">
                    <a href="https://github.com" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center text-[15px] font-medium text-[#1d1d1f] hover:text-[#0066cc] hover:bg-[#f5f5f7] px-6 py-3 rounded-full transition-all group border border-transparent hover:border-[#d2d2d7]">
                        View Archive on GitHub
                        <ArrowUpRight size={16} className="ml-2 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Projects;
