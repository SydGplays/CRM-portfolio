import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { clientController } from "../controllers/client.controller.js";

const router = Router();

router.use(authMiddleware);

router.get("/", clientController.getClients);
router.post("/", clientController.createClient);
router.post("/:id/notes", clientController.createClientNote);
router.get("/:id", clientController.getClientById);
router.put("/:id", clientController.updateClient);
router.delete("/:id", clientController.deleteClient);

export default router;
