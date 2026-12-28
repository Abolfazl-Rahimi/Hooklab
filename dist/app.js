import express from "express";
import router from "./routes/index.js";
import logging from "./config/logging.js";
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logging);
throw new Error("test");
app.use("/api", router);
export default app;
//# sourceMappingURL=app.js.map