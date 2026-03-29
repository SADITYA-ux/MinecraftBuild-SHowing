const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const mongoose = require('mongoose');

// Build Schema
const buildSchema = new mongoose.Schema({
    title: String,
    description: String,
    category: String,
    imageUrl: String,
    createdAt: { type: Date, default: Date.now }
});

const Build = mongoose.model('Build', buildSchema);

// Multer setup
const storage = multer.diskStorage({
    destination: './uploads/',
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage });

// GET all builds
router.get('/', async (req, res) => {
    try {
        const builds = await Build.find().sort({ createdAt: -1 });
        res.json(builds);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST new build
router.post('/', upload.single('image'), async (req, res) => {
    try {
        const { title, description, category } = req.body;
        const imageUrl = `/uploads/${req.file.filename}`;
        
        const build = new Build({ title, description, category, imageUrl });
        await build.save();
        
        res.status(201).json(build);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;