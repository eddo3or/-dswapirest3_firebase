const express = require("express");
const controller = require("../controllers/tasks.controller");
const { authenticate } = require("../middleware/auth.middleware");


const router = express.Router();

router.get("/",authenticate, controller.getTasks);
router.get("/:id",authenticate, controller.getTaskById);
router.post("/",authenticate, controller.createTask);
router.put("/:id",authenticate, controller.updateTask);
router.delete("/:id",authenticate, controller.deleteTask);

module.exports = router;
