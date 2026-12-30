import express from "express";
import router from "./routes/index.js";
import logging from "./config/logging.js";
import errorMiddleware from "./middlewares/error.middleware.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api", router);
app.use(errorMiddleware)

export default app;
