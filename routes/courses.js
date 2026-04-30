// routes/courses.js
const express = require('express');
const { getAllCourses, getCourseById, addCourse, updateCourse, deleteCourse } = require('../controllers/courseController');

const router = express.Router();

// CRUD API routes
router.get('/', getAllCourses);
router.get('/:id', getCourseById);
router.post('/', addCourse);
router.put('/:id', updateCourse);
router.delete('/:id', deleteCourse);

module.exports = router;