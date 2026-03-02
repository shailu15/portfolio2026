import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useProjects } from '../context/ProjectContext';
import { LogOut, Plus, Image as ImageIcon, Briefcase, Trash2, Link as LinkIcon, Save } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useSettings } from '../context/SettingsContext';

const Admin = () => {
    const { logout } = useAuth();
    const { projects, addProject, deleteProject } = useProjects();
    const { settings, updateSettings } = useSettings();
    const navigate = useNavigate();

    // Local state for settings form
    const [linksForm, setLinksForm] = useState({
        github: '',
        twitter: '',
        linkedin: ''
    });

    // Sync context settings to local state when loaded
    React.useEffect(() => {
        if (settings) {
            setLinksForm({
                github: settings.github || '',
                twitter: settings.twitter || '',
                linkedin: settings.linkedin || ''
            });
        }
    }, [settings]);

    const [newProject, setNewProject] = useState({
        title: '',
        category: 'Web Development',
        description: '',
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
        websiteLink: '',
        githubLink: ''
    });

    const handleAddProject = (e) => {
        e.preventDefault();
        if (!newProject.title || !newProject.description) return;

        addProject(newProject);
        setNewProject({
            title: '',
            category: 'Web Development',
            description: '',
            image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
            websiteLink: '',
            githubLink: ''
        });
    };

    const handleSaveLinks = async (e) => {
        e.preventDefault();
        const success = await updateSettings(linksForm);
        if (success) {
            alert('Social links updated successfully!');
        } else {
            alert('Failed to update social links.');
        }
    };

    return (
        <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-[#f5f5f7]">
            <div className="max-w-6xl mx-auto">

                {/* Admin Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 pb-6 border-b border-[#d2d2d7]">
                    <div>
                        <h1 className="text-[40px] font-semibold text-[#1d1d1f] tracking-tight leading-tight">Admin Dashboard</h1>
                        <p className="text-[17px] text-[#86868b] font-medium">Manage your portfolio projects globally.</p>
                    </div>
                    <button
                        onClick={logout}
                        className="mt-4 md:mt-0 flex items-center gap-2 bg-white border border-[#d2d2d7] text-[#1d1d1f] hover:text-red-500 hover:border-red-500 hover:bg-red-50 px-5 py-2.5 rounded-full text-[14px] font-medium transition-all shadow-sm"
                    >
                        <LogOut size={16} />
                        Sign Out
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Add Project Form */}
                    <motion.div
                        className="lg:col-span-1 bg-white rounded-[32px] p-8 border border-[#d2d2d7] shadow-sm h-fit"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-full bg-[#f5f5f7] flex items-center justify-center">
                                <Plus className="text-[#0066cc]" size={20} />
                            </div>
                            <h2 className="text-[21px] font-semibold text-[#1d1d1f] tracking-tight">Add New Project</h2>
                        </div>

                        <form onSubmit={handleAddProject} className="space-y-5">
                            <div>
                                <label className="block text-[13px] font-semibold text-[#1d1d1f] mb-2 px-1">Project Title</label>
                                <input
                                    type="text"
                                    value={newProject.title}
                                    onChange={e => setNewProject({ ...newProject, title: e.target.value })}
                                    className="w-full bg-[#fbfbfd] border border-[#d2d2d7] rounded-xl px-4 py-3 text-[14px] text-[#1d1d1f] placeholder-[#86868b] focus:outline-none focus:ring-2 focus:ring-[#0066cc]/30 focus:border-[#0066cc] focus:bg-white transition-all"
                                    placeholder="e.g., E-Commerce App"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-[13px] font-semibold text-[#1d1d1f] mb-2 px-1">Category</label>
                                <select
                                    value={newProject.category}
                                    onChange={e => setNewProject({ ...newProject, category: e.target.value })}
                                    className="w-full bg-[#fbfbfd] border border-[#d2d2d7] rounded-xl px-4 py-3 text-[14px] text-[#1d1d1f] focus:outline-none focus:ring-2 focus:ring-[#0066cc]/30 focus:border-[#0066cc] focus:bg-white transition-all appearance-none cursor-pointer"
                                >
                                    <option value="Web Development">Web Development</option>
                                    <option value="App Development">App Development</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-[13px] font-semibold text-[#1d1d1f] mb-2 px-1 flex items-center gap-1">
                                    <ImageIcon size={14} className="text-[#86868b]" /> Image URL
                                </label>
                                <input
                                    type="url"
                                    value={newProject.image}
                                    onChange={e => setNewProject({ ...newProject, image: e.target.value })}
                                    className="w-full bg-[#fbfbfd] border border-[#d2d2d7] rounded-xl px-4 py-3 text-[14px] text-[#1d1d1f] placeholder-[#86868b] focus:outline-none focus:ring-2 focus:ring-[#0066cc]/30 focus:border-[#0066cc] focus:bg-white transition-all text-ellipsis"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-[13px] font-semibold text-[#1d1d1f] mb-2 px-1">Description</label>
                                <textarea
                                    value={newProject.description}
                                    onChange={e => setNewProject({ ...newProject, description: e.target.value })}
                                    className="w-full bg-[#fbfbfd] border border-[#d2d2d7] rounded-xl px-4 py-3 text-[14px] text-[#1d1d1f] placeholder-[#86868b] focus:outline-none focus:ring-2 focus:ring-[#0066cc]/30 focus:border-[#0066cc] focus:bg-white transition-all h-24 resize-none"
                                    placeholder="Briefly describe the project..."
                                    required
                                />
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <label className="block text-[13px] font-semibold text-[#1d1d1f] mb-2 px-1">Website Link (Optional)</label>
                                    <input
                                        type="url"
                                        value={newProject.websiteLink}
                                        onChange={e => setNewProject({ ...newProject, websiteLink: e.target.value })}
                                        className="w-full bg-[#fbfbfd] border border-[#d2d2d7] rounded-xl px-4 py-3 text-[14px] text-[#1d1d1f] placeholder-[#86868b] focus:outline-none focus:ring-2 focus:ring-[#0066cc]/30 focus:border-[#0066cc] focus:bg-white transition-all"
                                        placeholder="https://..."
                                    />
                                </div>
                                <div className="flex-1">
                                    <label className="block text-[13px] font-semibold text-[#1d1d1f] mb-2 px-1">GitHub Link (Optional)</label>
                                    <input
                                        type="url"
                                        value={newProject.githubLink}
                                        onChange={e => setNewProject({ ...newProject, githubLink: e.target.value })}
                                        className="w-full bg-[#fbfbfd] border border-[#d2d2d7] rounded-xl px-4 py-3 text-[14px] text-[#1d1d1f] placeholder-[#86868b] focus:outline-none focus:ring-2 focus:ring-[#0066cc]/30 focus:border-[#0066cc] focus:bg-white transition-all"
                                        placeholder="https://github.com/..."
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-[#1d1d1f] text-white font-medium py-3 rounded-full text-[14px] hover:bg-[#000000] active:scale-[0.98] transition-all shadow-sm"
                            >
                                Publish Project
                            </button>
                        </form>
                    </motion.div>

                    {/* Social Links Form */}
                    <motion.div
                        className="lg:col-span-1 bg-white rounded-[32px] p-8 border border-[#d2d2d7] shadow-sm h-fit mt-8"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-full bg-[#f5f5f7] flex items-center justify-center">
                                <LinkIcon className="text-[#0066cc]" size={20} />
                            </div>
                            <h2 className="text-[21px] font-semibold text-[#1d1d1f] tracking-tight">Social Links</h2>
                        </div>

                        <form onSubmit={handleSaveLinks} className="space-y-5">
                            <div>
                                <label className="block text-[13px] font-semibold text-[#1d1d1f] mb-2 px-1">GitHub URL</label>
                                <input
                                    type="url"
                                    value={linksForm.github}
                                    onChange={e => setLinksForm({ ...linksForm, github: e.target.value })}
                                    className="w-full bg-[#fbfbfd] border border-[#d2d2d7] rounded-xl px-4 py-3 text-[14px] text-[#1d1d1f] placeholder-[#86868b] focus:outline-none focus:ring-2 focus:ring-[#0066cc]/30 focus:border-[#0066cc] focus:bg-white transition-all"
                                    placeholder="https://github.com/shailu15"
                                />
                            </div>
                            <div>
                                <label className="block text-[13px] font-semibold text-[#1d1d1f] mb-2 px-1">Twitter URL</label>
                                <input
                                    type="url"
                                    value={linksForm.twitter}
                                    onChange={e => setLinksForm({ ...linksForm, twitter: e.target.value })}
                                    className="w-full bg-[#fbfbfd] border border-[#d2d2d7] rounded-xl px-4 py-3 text-[14px] text-[#1d1d1f] placeholder-[#86868b] focus:outline-none focus:ring-2 focus:ring-[#0066cc]/30 focus:border-[#0066cc] focus:bg-white transition-all"
                                    placeholder="https://twitter.com/shailu15"
                                />
                            </div>
                            <div>
                                <label className="block text-[13px] font-semibold text-[#1d1d1f] mb-2 px-1">LinkedIn URL</label>
                                <input
                                    type="url"
                                    value={linksForm.linkedin}
                                    onChange={e => setLinksForm({ ...linksForm, linkedin: e.target.value })}
                                    className="w-full bg-[#fbfbfd] border border-[#d2d2d7] rounded-xl px-4 py-3 text-[14px] text-[#1d1d1f] placeholder-[#86868b] focus:outline-none focus:ring-2 focus:ring-[#0066cc]/30 focus:border-[#0066cc] focus:bg-white transition-all"
                                    placeholder="https://linkedin.com/in/shailu15"
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-[#1d1d1f] text-white font-medium py-3 rounded-full text-[14px] hover:bg-[#000000] active:scale-[0.98] transition-all shadow-sm flex justify-center items-center gap-2"
                            >
                                <Save size={16} /> Save Links
                            </button>
                        </form>
                    </motion.div>
                </div>

                <div className="mt-8">
                    {/* Current Projects Preview */}
                    <motion.div
                        className="lg:col-span-2 space-y-6"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="flex items-center gap-3 px-2">
                            <Briefcase className="text-[#86868b]" size={20} />
                            <h2 className="text-[21px] font-semibold text-[#1d1d1f] tracking-tight">Active Projects ({projects.length})</h2>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {projects.map(project => (
                                <div key={project.id} className="bg-white rounded-[24px] border border-[#d2d2d7] overflow-hidden shadow-sm flex flex-col group relative">

                                    {/* Delete Button */}
                                    <button
                                        onClick={() => deleteProject(project.id)}
                                        className="absolute top-3 right-3 z-30 p-2 bg-white/90 backdrop-blur-sm rounded-full text-red-500 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-red-50 hover:scale-110 border border-[#d2d2d7]/50"
                                        title="Delete Project"
                                    >
                                        <Trash2 size={16} />
                                    </button>

                                    <div className="h-40 overflow-hidden relative">
                                        <img src={project.image} alt={project.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100" />
                                        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-[11px] font-semibold text-[#1d1d1f] z-20">
                                            {project.category}
                                        </div>
                                    </div>
                                    <div className="p-5 flex-1 flex flex-col">
                                        <h3 className="text-[17px] font-semibold text-[#1d1d1f] mb-1 truncate pr-8">{project.title}</h3>
                                        <p className="text-[14px] text-[#86868b] line-clamp-2">{project.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                    </motion.div>

                </div>
            </div>
        </div>
    );
};

export default Admin;
