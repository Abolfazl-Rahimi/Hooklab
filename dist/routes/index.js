import { Router } from "express";
const router = Router();
import healthRouter from "./health.js";
import authRouter from "./auth.js";
router.use("/health", healthRouter);
router.use("auth", authRouter);
export default router;
//# sourceMappingURL=index.js.map