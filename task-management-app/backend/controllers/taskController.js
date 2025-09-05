const Task = require("../models/Task");

exports.createTask = async (req, res) => {
    const { title, description, dueDate, priority, status } = req.body;
    try {
        const task = new Task({ title, description, dueDate, priority, status });
        await task.save()
        res.json(task);
    } catch(err) {
        res.status(500).json({ msg: 'Server error' });
    }
}

exports.getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({ user: req.user.id });
        res.json(tasks);
    } catch(err) {
        res.status(500).json({ msg: 'Server error' });
    }
}

exports.updateTask = async (req, res) => {
    const { id } = req.params;
    try {
        const task = await Task.findById(id);
        if (!task) {
             res.status(400).json({ msg: 'Task not found' });
        }
        if (task.user.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'Unauthorized' });
        }
        task = await Task.findByIdAndUpdate(id, req.body, { new: true });
        res.json(task);
    } catch(err) {
        res.status(500).json({ msg: 'Server error' });
    }
}

exports.deleteTask = async (req, res) => {
    const { id } = req.params;
    try {
        const task = await Task.findById(id);
        if (!task) {
             res.status(400).json({ msg: 'Task not found' });
        }
        if (task.user.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'Unauthorized' });
        }
        task = await Task.findByIdAndDelete(id);
        res.json({ msg: 'Task deleted' });
    } catch(err) {
        res.status(500).json({ msg: 'Server error' });
    }
}