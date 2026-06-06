const Task = require("../models/Task");

const createTask = async (req, res) => {
    try{
        const {
            title,
            description,
            dueDate,
            assignedTo
        } = req.body;

        const task = await Task.create({
            title,
            description,
            dueDate,
            assignedTo,
            createdBy: req.user._id
        });

        res.status(201).json({
            success: true,
            task
        });
    }catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

const getTasks = async (req, res) => {
    try{
        const tasks = await Task.find({
            createdBy: req.user._id
        })
        .populate(
            "assignedTo",
            "name email"
        )
        .populate(
            "createdBy",
            "name email"
        )
        .sort({
            createdAt: -1
        });
        res.status(200).json({
            success: true,
            count: tasks.length,
            tasks
        });

    }catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

module.exports = {
    createTask,
    getTasks
};