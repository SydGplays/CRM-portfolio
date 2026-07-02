import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { taskController } from "../controllers/task.controller.js";

const router = Router();

router.use(authMiddleware);

router.get("/", taskController.getTasks);
router.post("/", taskController.createTask);
router.get("/:id", taskController.getTaskById);
router.put("/:id", taskController.updateTask);
router.delete("/:id", taskController.deleteTask);

export default router;
