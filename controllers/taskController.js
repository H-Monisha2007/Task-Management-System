const mongoose = require('mongoose');
const Task = require('../models/taskModel');

const allowedFields = ['title', 'description', 'status', 'priority', 'category', 'dueDate'];
const validStatuses = ['Pending', 'In Progress', 'Completed'];
const validPriorities = ['Low', 'Medium', 'High'];

function validateTaskInput(body, isUpdate = false) {
  const errors = [];
  if (!isUpdate && (!body.title || !String(body.title).trim())) errors.push('Title is required.');
  if (body.title !== undefined && (typeof body.title !== 'string' || body.title.trim().length < 2)) errors.push('Title must contain at least 2 characters.');
  if (body.status !== undefined && !validStatuses.includes(body.status)) errors.push('Status must be Pending, In Progress or Completed.');
  if (body.priority !== undefined && !validPriorities.includes(body.priority)) errors.push('Priority must be Low, Medium or High.');
  if (body.dueDate !== undefined && body.dueDate !== null && body.dueDate !== '' && Number.isNaN(Date.parse(body.dueDate))) errors.push('dueDate must be a valid date.');
  if (body.description !== undefined && typeof body.description !== 'string') errors.push('Description must be text.');
  return errors;
}

exports.createTask = async (req, res, next) => {
  try {
    const errors = validateTaskInput(req.body);
    if (errors.length) return res.status(400).json({ success: false, message: 'Validation failed', errors });
    const data = {};
    for (const field of allowedFields) if (req.body[field] !== undefined) data[field] = req.body[field];
    const task = await Task.create(data);
    return res.status(201).json({ success: true, message: 'Task created successfully', data: task });
  } catch (error) { next(error); }
};

exports.getTasks = async (req, res, next) => {
  try {
    const { status, priority, search, category, sort = 'newest', page = '1', limit = '10' } = req.query;
    const pageNum = Number(page), limitNum = Number(limit);
    if (!Number.isInteger(pageNum) || pageNum < 1 || !Number.isInteger(limitNum) || limitNum < 1 || limitNum > 100) {
      return res.status(400).json({ success: false, message: 'page must be >= 1 and limit must be between 1 and 100.' });
    }
    if (status && !validStatuses.includes(status)) return res.status(400).json({ success: false, message: 'Invalid status filter.' });
    if (priority && !validPriorities.includes(priority)) return res.status(400).json({ success: false, message: 'Invalid priority filter.' });
    const filter = {};
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (category) filter.category = category;
    if (search && search.trim()) filter.title = { $regex: search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
    const sortOptions = { newest: { createdAt: -1 }, oldest: { createdAt: 1 }, dueDate: { dueDate: 1 }, priority: { priority: -1 } };
    if (!sortOptions[sort]) return res.status(400).json({ success: false, message: 'sort must be newest, oldest, dueDate or priority.' });
    const [tasks, total] = await Promise.all([
      Task.find(filter).sort(sortOptions[sort]).skip((pageNum - 1) * limitNum).limit(limitNum),
      Task.countDocuments(filter)
    ]);
    return res.status(200).json({ success: true, count: tasks.length, pagination: { total, page: pageNum, limit: limitNum, pages: Math.ceil(total / limitNum) }, data: tasks });
  } catch (error) { next(error); }
};

exports.getTaskById = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid task ID.' });
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: 'Task not found.' });
    return res.status(200).json({ success: true, data: task });
  } catch (error) { next(error); }
};

exports.updateTask = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid task ID.' });
    const errors = validateTaskInput(req.body, true);
    if (errors.length) return res.status(400).json({ success: false, message: 'Validation failed', errors });
    const data = {};
    for (const field of allowedFields) if (req.body[field] !== undefined) data[field] = req.body[field];
    if (!Object.keys(data).length) return res.status(400).json({ success: false, message: 'Provide at least one field to update.' });
    const task = await Task.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    if (!task) return res.status(404).json({ success: false, message: 'Task not found.' });
    return res.status(200).json({ success: true, message: 'Task updated successfully', data: task });
  } catch (error) { next(error); }
};

exports.deleteTask = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid task ID.' });
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: 'Task not found.' });
    return res.status(200).json({ success: true, message: 'Task deleted successfully', data: task });
  } catch (error) { next(error); }
};

exports.getTaskSummary = async (req, res, next) => {
  try {
    const [total, pending, inProgress, completed, highPriority] = await Promise.all([
      Task.countDocuments(), Task.countDocuments({ status: 'Pending' }),
      Task.countDocuments({ status: 'In Progress' }), Task.countDocuments({ status: 'Completed' }),
      Task.countDocuments({ priority: 'High' })
    ]);
    return res.status(200).json({ success: true, data: { total, pending, inProgress, completed, highPriority } });
  } catch (error) { next(error); }
};

exports.getOverdueTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find({ dueDate: { $lt: new Date() }, status: { $ne: 'Completed' } }).sort({ dueDate: 1 });
    return res.status(200).json({ success: true, count: tasks.length, data: tasks });
  } catch (error) { next(error); }
};
