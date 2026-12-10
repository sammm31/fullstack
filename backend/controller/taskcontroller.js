
const Task = require("../models/taskmodel");

const createTask = async (req, res, next) => {
    try {
        const { title, description } = req.body;

        const task = await Task.create({
            title,
            description,
            userId: req.user.id
        });

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: task
        });

    } catch (error) {
        next(error);
    }
};



const getTasks = async (req, res, next) => {
    try {
        const tasks = await Task.find({
            userId: req.user.id
        });

        res.status(200).json({
            success: true,
            data: tasks
        });

    } catch (error) {
        next(error);
    }
};




const deleteTask = async (req, res, next) => {
    try {
        const { id } = req.params;

        const task = await Task.findOneAndDelete({
            _id: id,
            userId: req.user.id
        });

        if (!task) {
            const error = new Error("Task not found");
            error.statusCode = 404;
            return next(error);
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};

const updateTask = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { title, description, status } = req.body;

        const task = await Task.findOneAndUpdate(
            {
                _id: id,
                userId: req.user.id
            },
            {
                title,
                description,
                status
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            const error = new Error("Task not found");
            error.statusCode = 404;
            return next(error);
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: task
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    createTask,
    getTasks,
    updateTask,
    deleteTask
};
