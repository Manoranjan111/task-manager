import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";

import { connect } from "./dbconfig";
import AuthRoutes from "./routes/auth";
import TaskRoutes from "./routes/task";
import { verifyAuth } from "./middlewares/auth";
import { errorHandler } from "./middlewares/error-handler";

dotenv.config();
const app = express();
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:4173"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  }),
);
app.use(express.json());
app.use(bodyParser.json({ limit: "1mb" }));
app.use(bodyParser.urlencoded({ extended: true, limit: "1mb" }));
app.use(cookieParser());

connect();
app.get("/api/v1", (req, res) => {
  res.send("Server is Up and Running!");
});
app.use("/api/v1/auth", AuthRoutes);
app.use(verifyAuth);
app.use("/api/v1/task", TaskRoutes);
app.use(errorHandler);
app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
