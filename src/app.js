const express = require("express");
const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes")
const taskRoutes = require("./routes/taskRoutes");

const app = express();

app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Task Management API Running"
    });
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "OK"
    })
})

module.exports = app;