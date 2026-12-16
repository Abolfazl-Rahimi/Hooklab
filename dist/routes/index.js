import { Router } from "express";
const router = Router();
import healthRouter from "./health.js";
import authRouter from "./auth.js";
router.use("/health", healthRouter);
router.use("/auth", authRouter);
// router.use("/endpoint",)
export default router;
//# sourceMappingURL=index.js.map