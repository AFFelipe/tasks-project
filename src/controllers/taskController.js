const Task = require('../models/taskModel');

const index = (req, res) => res.json(Task.getAll());

const show = (req, res) => {
  const task = Task.getById(Number(req.params.id));
  if (!task) return res.status(404).json({ error: 'Not found' });
  res.json(task);
};

const store = (req, res) => {
  const { title, description, done } = req.body;
  if (!title) return res.status(400).json({ error: 'title is required' });
  res.status(201).json(Task.create({ title, description: description || '', done: done || false }));
};

const update = (req, res) => {
  const task = Task.update(Number(req.params.id), req.body);
  if (!task) return res.status(404).json({ error: 'Not found' });
  res.json(task);
};

const destroy = (req, res) => {
  const ok = Task.remove(Number(req.params.id));
  if (!ok) return res.status(404).json({ error: 'Not found' });
  res.status(204).send();
};

module.exports = { index, show, store, update, destroy };
