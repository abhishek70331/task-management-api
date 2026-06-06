const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
         description: {
            type: String,
            required: true
        },status: {
            type: String,
            enum: [
                "OPEN",
                "IN_PROGRESS",
                "COMPLETED"
            ],
            default: "OPEN"
        },
        dueDate: {
            type: Date
        },
        assignedTo: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }},
        {
        timestamps: true
        }
)

const Task = mongoose.model("Task", taskSchema);

module.exports = Task;