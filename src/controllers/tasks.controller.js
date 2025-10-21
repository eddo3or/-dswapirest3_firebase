const Task = require("../models/task.model");
const admin = require("../config/config");
const db = admin.firestore();
const collection = db.collection("tasks");

class taskController {
  // Método para obtener todas las tareas
  static async getTasks(req, res) {
    try {
      const tasks = await Task.getAllTasks();
      res.status(200).json(tasks);
    } catch (error) {
      res.status(400).json({
        error: "No se pudieron obtener las tareas",
      });
    }
  }

  // Método para obtener una tarea específica por su ID
  static async getTaskById(req, res) {
    try {
      const task = await Task.getTaskById(req.params.id);
      res.status(200).json(task);
    } catch (error) {
      res.status(404).json({ error: "Tarea no encontrada" });
    }
  }

  // Método para crear una nueva tarea
  static async createTask(req, res) {
    try {
      const taskData = req.body;

      const createdTask = await Task.createTask(taskData);
      res.status(201).json(createdTask);
    } catch (error) {
      console.error("Error al crear la tarea:", error);
      res
        .status(400)
        .json({ message: "Error al crear la tarea", error: error.message });
    }
  }

  // Método para actualizar una tarea existente
  static async updateTask(req, res) {
    try {
      const taskData = req.body;
      const updatedTask = await Task.updateTask(req.params.id, taskData);
      res.status(200).json(updatedTask);
    } catch (error) {
      res.status(404).json({
        message: "No se pudo actualizar la tarea",
      });
    }
  }

  // Método para eliminar una tarea
  static async deleteTask(req, res) {
    try {
      await Task.deleteTask(req.params.id);
      res.status(200).json({ message: "Tarea eliminada correctamente" });
    } catch (error) {
      res
        .status(400)
        .json({ message: "No se pudo eliminar la tarea, inténtalo de nuevo" });
    }
  }
}

// Exportamos la clase para que pueda ser utilizada en las rutas
module.exports = taskController;