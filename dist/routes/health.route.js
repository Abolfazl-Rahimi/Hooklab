import { Router } from "express";
const router = Router();
router.get("/", (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "hooklab is running",
    });
});
export default router;
//# sourceMappingURL=health.route.js.map