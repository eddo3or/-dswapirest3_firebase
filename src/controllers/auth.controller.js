const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/user.model');

const JWT_SECRET = process.env.JWT_SECRET || "jwt";

class authController {
  // Método para registrar un nuevo usuario
  static async register(req, res) {
    try {
      const { username, password } = req.body;
      
      if (!username || !password) {
        return res.status(400).json({ message: "Username and password are required" });
      }

      // Hashear la contraseña antes de guardarla
      const hashedPassword = await bcrypt.hash(password, 10);
      
      const createdUser = await User.createUser({ 
        username, 
        password: hashedPassword 
      });
      
      res.status(201).json(createdUser);
    } catch (error) {
      console.error("Error al registrar usuario:", error);
      res.status(400).json({ 
        message: "Error al registrar usuario", 
        error: error.message 
      });
    }
  }

  // Método para iniciar sesión
  static async login(req, res) {
    try {
      const { username, password } = req.body;
      
      if (!username || !password) {
        return res.status(400).json({ message: "Username and password are required" });
      }

      // Obtener todos los usuarios y buscar por username
      const users = await User.getAllUsers();
      const user = users.find(u => u.username === username);
      
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const match = await bcrypt.compare(password, user.password);
      if (!match) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const token = jwt.sign(
        { id: user.id, username: user.username }, 
        JWT_SECRET, 
        { expiresIn: '1h' }
      );
      
      res.status(200).json({ 
        token,
        user: {
          id: user.id,
          username: user.username
        }
      });
    } catch (error) {
      console.error("Error al iniciar sesión:", error);
      res.status(400).json({ 
        message: "Error al iniciar sesión", 
        error: error.message 
      });
    }
  }
}

// Exportamos la clase para que pueda ser utilizada en las rutas
module.exports = authController;