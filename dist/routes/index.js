import { Router } from "express";
const router = Router();
import healthRouter from "./health.route.js";
import authRouter from "./auth.route.js";
import endpointRouter from "./endpoint.route.js";
import webhookRouter from "./webhook.route.js";
import requestRouter from "../routes/request.route.js";
import isLoggedIN from "../middlewares/auth.middleware.js";
router.use("/health", healthRouter);
router.use("/auth", authRouter);
router.use("/endpoints", isLoggedIN, endpointRouter);
router.use("/webhooks", webhookRouter);
router.use("/requests", isLoggedIN, requestRouter);
export default router;
//# sourceMappingURL=index.js.map