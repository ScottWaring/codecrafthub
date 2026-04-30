// controllers/courseController.js
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/courses.json');

// Helper function to read JSON data
function readCourses() {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

// Helper function to write JSON data
function writeCourses(data) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

// Get all courses
function getAllCourses(req, res) {
    const courses = readCourses();
    res.json(courses);
}

// Get course by ID
function getCourseById(req, res) {
    const courses = readCourses();
    const course = courses.find(c => c.id === parseInt(req.params.id));

    if (!course) {
        return res.status(404).json({ error: 'Course not found' });
    }

    res.json(course);
}

// Add a new course
function addCourse(req, res) {
    const courses = readCourses();
    const newCourse = {
        id: courses.length + 1,
        name: req.body.name,
        description: req.body.description,
        targetDate: req.body.targetDate,
        status: req.body.status || 'Not Started',
    };

    courses.push(newCourse);
    writeCourses(courses);

    res.status(201).json(newCourse);
}

// Update a course
function updateCourse(req, res) {
    const courses = readCourses();
    const courseIndex = courses.findIndex(c => c.id === parseInt(req.params.id));

    if (courseIndex === -1) {
        return res.status(404).json({ error: 'Course not found' });
    }

    courses[courseIndex] = { ...courses[courseIndex], ...req.body };
    writeCourses(courses);

    res.json(courses[courseIndex]);
}

// Delete a course
function deleteCourse(req, res) {
    const courses = readCourses();
    const filteredCourses = courses.filter(c => c.id !== parseInt(req.params.id));

    if (courses.length === filteredCourses.length) {
        return res.status(404).json({ error: 'Course not found' });
    }

    writeCourses(filteredCourses);

    res.sendStatus(204); // No Content
}

module.exports = { getAllCourses, getCourseById, addCourse, updateCourse, deleteCourse };