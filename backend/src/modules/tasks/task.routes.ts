import { Router } from "express";
import { taskController } from "./task.controller";
const router = Router();

router.get("/", taskController.getAll);
router.get("/:id", taskController.getById);
router.post("/", taskController.create);
router.patch("/:id", taskController.update);
router.delete("/:id", taskController.delete);

export const taskRoutes = router;
