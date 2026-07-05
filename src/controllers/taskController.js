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

    try {

        const {
            search,
            status,
            sortBy,
            page = 1,
            limit = 5
        } = req.query;

        const query = {
            createdBy: req.user._id
        };

        // Search
        if (search) {

            query.$or = [
                {
                    title: {
                        $regex: search,
                        $options: "i"
                    }
                },
                {
                    description: {
                        $regex: search,
                        $options: "i"
                    }
                }
            ];

        }

        // Filter
        if (status) {

            query.status = status;

        }

        const tasks = await Task.find(query)
            .populate(
                "assignedTo",
                "name email"
            )
            .populate(
                "createdBy",
                "name email"
            )
            .sort(
                sortBy
                    ? { [sortBy]: 1 }
                    : { createdAt: -1 }
            )
            .skip(
                (page - 1) * limit
            )
            .limit(limit);

        const totalTasks = await Task.countDocuments(
            query
        );

        res.status(200).json({
            success: true,
            totalTasks,
            currentPage: Number(page),
            totalPages: Math.ceil(
                totalTasks / limit
            ),
            tasks
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

const getTaskById = async (req, res) => {

    try {

        const task = await Task.findById(
            req.params.id
        )
        .populate(
            "assignedTo",
            "name email"
        )
        .populate(
            "createdBy",
            "name email"
        );

        if (!task) {

            return res.status(404).json({
                success: false,
                message: "Task not found"
            });

        }
        if (
            task.createdBy._id.toString() !==
            req.user._id.toString()
        ) {
            return res.status(403).json({
            success: false,
            message: "Access denied"
        });
    }

        res.status(200).json({
            success: true,
            task
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

const updateTask = async (req, res) => {

    try {

        const task = await Task.findById(
            req.params.id
        );

        if (!task) {

            return res.status(404).json({
                success: false,
                message: "Task not found"
            });

        }

        // Ownership check
        if (
            task.createdBy.toString() !==
            req.user._id.toString()
        ) {

            return res.status(403).json({
                success: false,
                message: "Access denied"
            });

        }

        const updatedTask =
            await Task.findByIdAndUpdate(
                req.params.id,
                req.body,
                {
                    new: true,
                    runValidators: true
                }
            );

        res.status(200).json({
            success: true,
            task: updatedTask
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

const deleteTask = async (req, res) => {

    try {

        const task = await Task.findById(
            req.params.id
        );

        if (!task) {

            return res.status(404).json({
                success: false,
                message: "Task not found"
            });

        }

        // Ownership check
        if (
            task.createdBy.toString() !==
            req.user._id.toString()
        ) {

            return res.status(403).json({
                success: false,
                message: "Access denied"
            });

        }

        await task.deleteOne();

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
};