import Task from "../models/Task.js";

export const getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find({ user: req.user._id }).sort({
      createdAt: -1,
    });

    res.json(tasks);
  } catch (error) {
    next(error);
  }
};

export const createTask = async (req, res, next) => {
  try {
    const { title, lead, dueDate } = req.body;

    if (!title || !lead || !dueDate) {
      res.status(400);
      throw new Error("All fields are required");
    }

    const task = await Task.create({
      user: req.user._id,
      title,
      lead,
      dueDate,
      status: "Pending",
    });

    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

export const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }

    if (req.body.title !== undefined) task.title = req.body.title;
    if (req.body.lead !== undefined) task.lead = req.body.lead;
    if (req.body.dueDate !== undefined) task.dueDate = req.body.dueDate;
    if (req.body.status !== undefined) task.status = req.body.status;

    res.json(await task.save());
  } catch (error) {
    next(error);
  }
};

export const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }

    await task.deleteOne();

    res.json({
      message: "Task deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};