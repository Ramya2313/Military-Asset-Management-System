const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Import routes
const assignmentsRoutes = require('./routes/assignments');

// Use routes
app.use('/assignments', assignmentsRoutes);

// Test route
app.get('/', (req, res) => {
    res.send("API is working");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});