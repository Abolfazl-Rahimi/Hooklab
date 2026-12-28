import { Router } from "express";
import Controller from "../controllers/endpoint.controller.js";
import validator from "../middlewares/endpoint.validator.js";
const router = Router();
router.post("/", validator.createValidator(), Controller.validate, Controller.create);
router.delete("/:id", Controller.delete);
router.get("/:id/requests", Controller.getRequests);
export default router;
//# sourceMappingURL=endpoint.route.js.map