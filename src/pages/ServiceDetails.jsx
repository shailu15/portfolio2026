import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Layout, Smartphone, ArrowUpRight, Github, Globe } from 'lucide-react';
import { useProjects } from '../context/ProjectContext';

const ServiceDetails = () => {
    const { serviceId } = useParams();
    const { projects } = useProjects();

    // Basic mock data based on service
    const serviceInfo = {
        web: {
            title: 'Web Development Services',
            description: 'Custom React & Next.js applications tailored to your business needs.',
            icon: <Layout size={32} className="text-[#0066cc]" />,
            category: 'Web Development'
        },
        app: {
            title: 'App Development Services',
            description: 'Cross-platform native mobile applications built with React Native.',
            icon: <Smartphone size={32} className="text-[#0066cc]" />,
            category: 'App Development'
        }
    };

    const info = serviceInfo[serviceId] || { title: 'Service Details', description: 'Explore our services.', icon: <Layout size={32} />, category: '' };

    // Filter projects by current category
    const categoryProjects = projects.filter(project => project.category === info.category);

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
    };

    return (
        <div className="min-h-screen pt-24 pb-24 px-4 sm:px-6 lg:px-8 bg-[#fbfbfd]">
            <div className="max-w-6xl mx-auto">

                <div className="mb-12">
                    <Link to="/" className="inline-flex items-center text-[#86868b] hover:text-[#1d1d1f] font-medium text-[15px] mb-8 transition-colors">
                        <ArrowLeft size={18} className="mr-2" />
                        Back to Home
                    </Link>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="bg-white border border-[#d2d2d7] rounded-[32px] p-8 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-8"
                    >
                        <div className="w-20 h-20 rounded-full bg-[#f5f5f7] flex-shrink-0 flex items-center justify-center border border-[#d2d2d7]/50 shadow-sm">
                            {info.icon}
                        </div>

                        <div className="flex-1">
                            <h1 className="text-[32px] md:text-[48px] font-semibold text-[#1d1d1f] tracking-tight leading-tight mb-3">
                                {info.title}
                            </h1>
                            <p className="text-[19px] text-[#86868b] font-medium leading-[1.4] max-w-2xl">
                                {info.description}
                            </p>
                        </div>

                        <div className="md:ml-auto">
                            <a href="/#contact" className="inline-block bg-[#0066cc] text-white px-8 py-3 rounded-full text-[15px] font-medium hover:bg-[#0077ed] hover:shadow-sm transition-all hover:-translate-y-0.5 whitespace-nowrap">
                                Start a Project
                            </a>
                        </div>
                    </motion.div>
                </div>

                {/* Dynamic Projects Grid for the selected category */}
                {categoryProjects.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="mt-20"
                    >
                        <h2 className="text-[28px] font-semibold text-[#1d1d1f] tracking-tight mb-8 px-2">
                            Recent {info.category} Work
                        </h2>

                        <motion.div
                            variants={container}
                            initial="hidden"
                            animate="show"
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
                        >
                            <AnimatePresence>
                                {categoryProjects.map((project) => (
                                    <motion.div
                                        key={project.id}
                                        variants={item}
                                        layout
                                        className="group relative cursor-pointer flex flex-col h-full bg-white rounded-[24px] border border-[#d2d2d7] overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                                    >
                                        <div className="block overflow-hidden bg-[#f5f5f7] aspect-[4/3] relative">
                                            <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
                                            <img
                                                src={project.image}
                                                alt={project.title}
                                                className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] grayscale-[0.2] group-hover:grayscale-0"
                                            />

                                            {/* Floating Action Button */}
                                            <div className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 transform translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 z-20 shadow-sm border border-[#d2d2d7]">
                                                <ArrowUpRight className="text-[#1d1d1f]" size={16} />
                                            </div>
                                        </div>

                                        <div className="p-6 flex flex-col flex-1">
                                            <h3 className="text-[21px] font-semibold text-[#1d1d1f] tracking-tight mb-2 group-hover:text-[#0066cc] transition-colors line-clamp-1">{project.title}</h3>
                                            <p className="text-[15px] text-[#86868b] leading-[1.5] font-medium line-clamp-3 mb-4">{project.description}</p>

                                            {/* Action Links */}
                                            {(project.githubLink || project.websiteLink) && (
                                                <div className="flex items-center gap-3 mt-auto pt-2 border-t border-[#d2d2d7]/50">
                                                    {project.githubLink && (
                                                        <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[#1d1d1f] transition-colors border border-[#d2d2d7]" title="View Source on GitHub">
                                                            <Github size={16} />
                                                        </a>
                                                    )}
                                                    {project.websiteLink && (
                                                        <a href={project.websiteLink} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[#1d1d1f] transition-colors border border-[#d2d2d7]" title="Visit Website">
                                                            <Globe size={16} />
                                                        </a>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </motion.div>
                    </motion.div>
                )}

                {categoryProjects.length === 0 && (
                    <div className="mt-20 text-center py-16 bg-[#f5f5f7] rounded-[32px] border border-[#d2d2d7] border-dashed">
                        <h3 className="text-[21px] font-semibold text-[#86868b] mb-2">No projects found</h3>
                        <p className="text-[15px] text-[#86868b]">Projects added via the admin panel will appear here.</p>
                    </div>
                )}

            </div>
        </div>
    );
};

export default ServiceDetails;
