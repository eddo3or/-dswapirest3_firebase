const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || "jwt";

function authenticate(req, res, next) {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) return res.status(401).json({ message: "No autorizado" });

    try {
        req.user = jwt.verify(token, JWT_SECRET);
        next();
    } catch {
        return res.status(401).json({ message: "Token inválido" });
    }
}

module.exports = { authenticate };