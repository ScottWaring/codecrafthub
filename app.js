// app.js
const express = require("express");
const fs = require("fs");
const path = require("path");
const bodyParser = require("body-parser");

// Initialize the Express app
const app = express();
app.use(bodyParser.json()); // Middleware to parse JSON requests

// Define the JSON file path
const filePath = path.join(__dirname, "courses.json");

// Ensure the JSON file exists; create it if it doesn't
if (!fs.existsSync(filePath)) {
  fs.writeFileSync(filePath, JSON.stringify([]));
}

// Helper function: Read courses from the JSON file
const readCourses = () => {
  try {
    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading courses.json:", error);
    return [];
  }
};

// Helper function: Write courses to the JSON file
const writeCourses = (courses) => {
  try {
    fs.writeFileSync(filePath, JSON.stringify(courses, null, 2));
  } catch (error) {
    console.error("Error writing to courses.json:", error);
    throw new Error("Failed to save data");
  }
};

// POST /api/courses - Add a new course
app.post("/api/courses", (req, res) => {
  const { name, description, target_date, status } = req.body;

  // Validate required fields
  if (!name || !description || !target_date || !status) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  // Validate status value
  const validStatuses = ["Not Started", "In Progress", "Completed"];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: "Invalid status value" });
  }

  const courses = readCourses();

  // Generate new course with auto-generated ID and created_at timestamp
  const newCourse = {
    id: courses.length + 1, // Auto-increment ID
    name,
    description,
    target_date,
    status,
    created_at: new Date().toISOString(),
  };

  courses.push(newCourse);
  writeCourses(courses);

  res.status(201).json(newCourse); // Send success response
});

// GET /api/courses - Get all courses
app.get("/api/courses", (req, res) => {
  const courses = readCourses();
  res.json(courses);
});

// GET /api/courses/:id - Get a specific course
app.get("/api/courses/:id", (req, res) => {
  const courses = readCourses();
  const courseId = parseInt(req.params.id);

  // Find course by ID
  const course = courses.find((c) => c.id === courseId);
  if (!course) {
    return res.status(404).json({ error: "Course not found" });
  }

  res.json(course);
});

// PUT /api/courses/:id - Update a course
app.put("/api/courses/:id", (req, res) => {
  const courses = readCourses();
  const courseId = parseInt(req.params.id);

  // Find course by ID
  const courseIndex = courses.findIndex((c) => c.id === courseId);
  if (courseIndex === -1) {
    return res.status(404).json({ error: "Course not found" });
  }

  const { name, description, target_date, status } = req.body;

  // Update only defined fields while validating updates
  if (status && !["Not Started", "In Progress", "Completed"].includes(status)) {
    return res.status(400).json({ error: "Invalid status value" });
  }

  const updatedCourse = {
    ...courses[courseIndex],
    ...(name && { name }), // Update name if provided
    ...(description && { description }), // Update description if provided
    ...(target_date && { target_date }), // Update target_date if provided
    ...(status && { status }), // Update status if provided
  };

  courses[courseIndex] = updatedCourse;
  writeCourses(courses);

  res.json(updatedCourse);
});

// DELETE /api/courses/:id - Delete a course
app.delete("/api/courses/:id", (req, res) => {
  const courses = readCourses();
  const courseId = parseInt(req.params.id);

  // Filter out the course with the given ID
  const filteredCourses = courses.filter((c) => c.id !== courseId);

  if (filteredCourses.length === courses.length) {
    return res.status(404).json({ error: "Course not found" });
  }

  writeCourses(filteredCourses);

  res.sendStatus(204); // No Content
});

// Error handling for unexpected errors
app.use((err, req, res, next) => {
  console.error("Unhandled Error:", err);
  res.status(500).json({ error: "Internal server error" });
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`CodeCraftHub server is running on http://localhost:${PORT}`);
});
