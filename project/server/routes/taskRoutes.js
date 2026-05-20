const express = require("express");

const Task = require("../models/Task");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


// GET ALL TASKS
router.get("/", authMiddleware, async (req, res) => {

    try {

        const tasks = await Task.find({
            user: req.user.id
        });

        res.json(tasks);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});


// CREATE TASK
router.post("/", authMiddleware, async (req, res) => {

    try {

        const task = new Task({
            title: req.body.title,
            user: req.user.id
        });

        await task.save();

        res.status(201).json(task);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;