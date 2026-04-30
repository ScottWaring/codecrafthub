// server.js
const express = require('express');
const bodyParser = require('body-parser');
const courseRoutes = require('./routes/courses');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use('/courses', courseRoutes);

// Start the server
app.listen(PORT, () => {
    console.log(`CodeCraftHub server running on http://localhost:${PORT}`);
});