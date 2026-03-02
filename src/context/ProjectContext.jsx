import React, { createContext, useState, useEffect, useContext } from 'react';

const ProjectContext = createContext(null);

export const ProjectProvider = ({ children }) => {
    const [projects, setProjects] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // Fetch projects from MongoDB API on mount
    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            setIsLoading(true);
            const res = await fetch('http://localhost:5000/api/projects');
            if (res.ok) {
                const data = await res.json();
                setProjects(data);
            } else {
                console.error('Failed to fetch projects');
            }
        } catch (err) {
            console.error('API connection error:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const addProject = async (project) => {
        try {
            const res = await fetch('http://localhost:5000/api/projects', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(project)
            });

            if (res.ok) {
                const newProject = await res.json();
                setProjects(prev => [newProject, ...prev]);
            } else {
                console.error('Failed to save project to MongoDB');
            }
        } catch (err) {
            console.error('Error saving project:', err);
        }
    };

    const deleteProject = async (id) => {
        try {
            const res = await fetch(`http://localhost:5000/api/projects/${id}`, {
                method: 'DELETE'
            });

            if (res.ok) {
                setProjects(prev => prev.filter(p => p.id !== id));
            } else {
                console.error('Failed to delete project from MongoDB');
            }
        } catch (err) {
            console.error('Error deleting project:', err);
        }
    };

    return (
        <ProjectContext.Provider value={{ projects, addProject, deleteProject, isLoading }}>
            {children}
        </ProjectContext.Provider>
    );
};

export const useProjects = () => useContext(ProjectContext);
