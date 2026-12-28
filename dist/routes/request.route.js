import { Router } from "express";
import Controller from "../controllers/requests.controller.js";
const router = Router();
router.get("/", Controller.getAll);
router.get("/:id", Controller.getOne);
export default router;
//# sourceMappingURL=request.route.js.map