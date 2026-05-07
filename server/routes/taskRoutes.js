const express = require("express");
const prisma = require("../config/db");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, async (req, res) => {
  try {
    const {
      title,
      description,
      assignedToId,
      projectId,
    } = req.body;

    const task = await prisma.task.create({
      data: {
        title,
        description,
        assignedToId,
        projectId,
      },
    });

    res.status(201).json({
      message: "Task created",
      task,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
});

router.get("/", authMiddleware, async (req, res) => {
  try {
    const tasks = await prisma.task.findMany({
      include: {
        assignedTo: true,
        project: true,
      },
    });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
});

router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const { status } = req.body;

    const updatedTask = await prisma.task.update({
      where: {
        id: Number(req.params.id),
      },
      data: {
        status,
      },
    });

    res.json({
      message: "Task updated",
      updatedTask,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
});

module.exports = router;