// Importamos la configuración de Firebase Admin
const admin = require("../config/config"); // Asegúrate de que la ruta sea correcta

// Accedemos a Firestore
const db = admin.firestore();
module.exports = db;

// Referencia a la colección "Users" en Firestore
const collection = db.collection("users");

class User {
  // Método para obtener todos los usuarios
  static async getAllUsers() {
    const snapshot = await collection.get(); // Obtiene todos los documentos de la colección
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })); // Devuelve un array con los usuarios
  }

  // Método para obtener un usuario por su ID
  static async getUserById(id) {
    const doc = await collection.doc(id).get(); // Obtiene el documento por ID
    if (!doc.exists) throw new Error("Usuario no encontrado"); // Si no existe, lanza un error
    return { id: doc.id, ...doc.data() }; // Devuelve el usuario con su ID
  }

  // Método para crear un nuevo usuario
  static async createUser(userData) {
    const docRef = await collection.add(userData); // Agrega un nuevo usuario a la colección
    return { id: docRef.id, ...userData }; // Devuelve el usuario creado con su nuevo ID
  }

  // Método para actualizar un usuario existente
  static async updateUser(id, updatedData) {
    // Verificar que el usuario existe antes de actualizar
    await this.getUserById(id); // Esto lanzará un error si el usuario no existe
    
    // Actualizar el usuario en la base de datos con los nuevos datos
    await collection.doc(id).update(updatedData);

    // Devolver el usuario actualizado, incluyendo el ID y los nuevos datos
    return { id, ...updatedData };
  }

  // Método para eliminar un usuario
  static async deleteUser(id) {
    await collection.doc(id).delete(); // Elimina el usuario por ID
    return { id, message: "Usuario eliminado" }; // Mensaje de confirmación
  }
}

// Exportamos la clase User para su uso en el controlador
module.exports = User;