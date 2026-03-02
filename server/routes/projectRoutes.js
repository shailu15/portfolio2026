const express = require('express');
const Project = require('../models/Project');
const router = express.Router();

// GET all projects
router.get('/', async (req, res) => {
    try {
        const projects = await Project.find().sort({ createdAt: -1 });
        // Transform _id to id to match frontend expectations
        const formattedProjects = projects.map(p => ({
            id: p._id.toString(),
            title: p.title,
            category: p.category,
            image: p.image,
            description: p.description,
            websiteLink: p.websiteLink,
            githubLink: p.githubLink
        }));
        res.json(formattedProjects);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST a new project
router.post('/', async (req, res) => {
    const { title, category, image, description, websiteLink, githubLink } = req.body;

    if (!title || !category || !image || !description) {
        return res.status(400).json({ message: 'All fields are required.' });
    }

    const project = new Project({
        title,
        category,
        image,
        description,
        websiteLink,
        githubLink
    });

    try {
        const newProject = await project.save();
        // Return formatted to match frontend
        res.status(201).json({
            id: newProject._id.toString(),
            title: newProject.title,
            category: newProject.category,
            image: newProject.image,
            description: newProject.description,
            websiteLink: newProject.websiteLink,
            githubLink: newProject.githubLink
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE a project
router.delete('/:id', async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);
        if (!project) return res.status(404).json({ message: 'Project not found' });

        await Project.findByIdAndDelete(req.params.id);
        res.json({ message: 'Project deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
