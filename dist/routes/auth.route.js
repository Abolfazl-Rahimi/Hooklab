import { Router } from "express";
import Controller from "../controllers/auth.controller.js";
import validator from "../middlewares/auth.validator.js";
const router = Router();
router.post("/login", validator.loginValidator(), Controller.validate, Controller.login);
router.post("/register", validator.registerValidator(), Controller.validate, Controller.register);
export default router;
//# sourceMappingURL=auth.route.js.map