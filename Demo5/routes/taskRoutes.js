import express from "express";
import mongoose from "mongoose";
import Task from "../models/Task.js";

const router = express.Router();

const validStatuses = ["Pending", "In Progress", "Completed"];
const validPriorities = ["Low", "Medium", "High"];

// TEST 1: Create a task
router.post("/", async (req, res) => {
    try {
        const { title, description, status, priority } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: "Title is required"
            });
        }

        if (status && !validStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid status"
            });
        }

        if (priority && !validPriorities.includes(priority)) {
            return res.status(400).json({
                message: "Invalid priority"
            });
        }

        const task = await Task.create({
            title,
            description,
            status,
            priority
        });

        return res.status(201).json(task);

    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
});


// TEST 2: Get all tasks and filter by status
router.get("/", async (req, res) => {
    try {
        const { status } = req.query;

        const filter = {};

        if (status) {
            if (!validStatuses.includes(status)) {
                return res.status(400).json({
                    message: "Invalid status"
                });
            }

            filter.status = status;
        }

        const tasks = await Task.find(filter);

        return res.status(200).json(tasks);

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
});


// TEST 3, 4 and 12: Get task by ID
router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        return res.status(200).json(task);

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
});


// TEST 9 and 10: Update task
router.put("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        const allowedFields = [
            "title",
            "description",
            "status",
            "priority"
        ];

        const updateData = {};

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updateData[field] = req.body[field];
            }
        });

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                message: "No valid fields provided"
            });
        }

        if (
            updateData.status &&
            !validStatuses.includes(updateData.status)
        ) {
            return res.status(400).json({
                message: "Invalid status"
            });
        }

        if (
            updateData.priority &&
            !validPriorities.includes(updateData.priority)
        ) {
            return res.status(400).json({
                message: "Invalid priority"
            });
        }

        if (
            updateData.title !== undefined &&
            !updateData.title.trim()
        ) {
            return res.status(400).json({
                message: "Title is required"
            });
        }

        const task = await Task.findByIdAndUpdate(
            id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        return res.status(200).json(task);

    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
});


// TEST 11: Delete task
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        const task = await Task.findByIdAndDelete(id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        return res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
});

export default router;