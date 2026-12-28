import { Router } from "express";
import Controller from "../controllers/webhook.controller.js";
const router = Router();
router.all("/:identifier", Controller.receive);
export default router;
//# sourceMappingURL=webhook.route.js.map