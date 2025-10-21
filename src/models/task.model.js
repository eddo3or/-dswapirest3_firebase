// Importamos la configuración de Firebase Admin
const admin = require("../config/config"); // Asegúrate de que la ruta sea correcta

// Accedemos a Firestore
const db = admin.firestore();
module.exports = db;

// Referencia a la colección "Tasks" en Firestore
const collection = db.collection("tasks");

class Task {
  // Método para obtener todas los tasks
  static async getAllTasks() {
    const snapshot = await collection.get(); // Obtiene todos los documentos de la colección
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })); // Devuelve un array con los tasks
  }

  // Método para obtener un task por su ID
  static async getTaskById(id) {
    const doc = await collection.doc(id).get(); // Obtiene el documento por ID
    if (!doc.exists) throw new Error("Task not found"); // Si no existe, lanza un error
    return { id: doc.id, ...doc.data() }; // Devuelve el task con su ID
  }

  // Método para crear una nueva tarea
  static async createTask(taskData) {
    const docRef = await collection.add(taskData); // Agrega una nuevo task a la colección
    return { id: docRef.id, ...taskData }; // Devuelve la tarea creada con su nuevo ID
  }

  // Método para actualizar un task existente
  static async updateTask(id, updatedData) {
    // Obtener los datos actuales del task utilizando el ID proporcionado.
    const taskData = await this.getTaskById(id); // Obtener los datos actuales del task

    // Actualizar el task en la base de datos con los nuevos datos y los lugares disponibles recalculados.
    await collection.doc(id).update({
      ...updatedData, // Se mantiene el resto de los datos del task, solo actualizando los necesarios
      lugaresDisponibles: nuevosLugaresDisponibles, // Actualizamos la disponibilidad de lugares con el nuevo cálculo
    });

    // Devolver el task actualizado, incluyendo el ID y los nuevos datos.
    return { id, ...updatedData }; // Devuelve el task actualizado
  }

  // Método para eliminar un task
  static async deleteTask(id) {
    await collection.doc(id).delete(); // Elimina el task por ID
    return { id, message: "Tasko elimanado" }; // Mensaje de confirmación
  }

}

// Exportamos la clase Task para su uso en el controlador
module.exports = Task;