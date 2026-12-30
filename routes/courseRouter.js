
const express = require('express');
const router = express.Router();
const Courses = require('../models/Course');

// CREATE - Add a new course
router.post('/', async (req, res) => {
    try {
        const newCourse = await Courses.create(req.body);
        res.status(201).json(newCourse);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// READ - Get all courses
router.get('/', async (req, res) => {
    try {
        const courses = await Courses.find();
        res.json(courses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// READ - Get a specific course
router.get('/:id', async (req, res) => {
    try {
        const course = await Courses.findById(req.params.id);

        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }

        res.json(course);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// UPDATE - Update a course
router.put('/:id', async (req, res) => {
    try {
        const result = await Courses.updateOne(
            { _id: req.params.id },
            { $set: req.body },
            { runValidators: true }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({ message: 'Course not found' });
        }

        res.json({ message: 'Course updated successfully', result });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE - Delete a course
router.delete('/:id', async (req, res) => {
    try {
        const result = await Courses.deleteOne({
            _id: req.params.id
        });

        if (result.deletedCount === 0) {
            return res.status(404).json({ message: 'Course not found' });
        }

        res.json({ message: 'Course deleted successfully' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
