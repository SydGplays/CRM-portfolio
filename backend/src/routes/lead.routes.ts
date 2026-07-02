import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { leadController } from "../controllers/lead.controller.js";

const router = Router();

router.use(authMiddleware);

router.get("/", leadController.getLeads);
router.post("/", leadController.createLead);
router.get("/:id", leadController.getLeadById);
router.put("/:id", leadController.updateLead);
router.delete("/:id", leadController.deleteLead);

export default router;
