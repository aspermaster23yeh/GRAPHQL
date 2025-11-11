const taskModel = require('../models/taskModel');
const { sendTaskCompletionEmail } = require('../services/emailService');

const resolvers = {
  Query: {
    getAllTasks: async () => taskModel.getAllTasks(),
  },
  Mutation: {
    createTask: async (_, { name, description }) => {
      return taskModel.createTask(name, description);
    },
    updateTask: async (_, { id, name, description }) => {
      return taskModel.updateTask(id, name, description);
    },
    deleteTask: async (_, { id }) => {
      return taskModel.deleteTask(id);
    },
    completeTask: async (_, { id }) => {
      const task = taskModel.completeTask(id);
      
      // Enviar email de notificación
      await sendTaskCompletionEmail(task.id, task.name);
      
      return task;
    },
  },
};

module.exports = resolvers;
