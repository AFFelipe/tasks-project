let tasks = [];
let nextId = 1;

const getAll = () => tasks;
const getById = (id) => tasks.find((t) => t.id === id);
const create = (data) => {
  const task = { id: nextId++, ...data, createdAt: new Date().toISOString() };
  tasks.push(task);
  return task;
};
const update = (id, data) => {
  const idx = tasks.findIndex((t) => t.id === id);
  if (idx === -1) return null;
  tasks[idx] = { ...tasks[idx], ...data };
  return tasks[idx];
};
const remove = (id) => {
  const idx = tasks.findIndex((t) => t.id === id);
  if (idx === -1) return false;
  tasks.splice(idx, 1);
  return true;
};

module.exports = { getAll, getById, create, update, remove };
