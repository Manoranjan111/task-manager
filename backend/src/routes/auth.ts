import express from "express";
import { SchemaValidater } from "../middlewares/valid-schema";
import { verifyAuth } from "../middlewares/auth";
import { loginSchema, signupSchema } from "../entity/auth";
import {
  loginUser,
  logoutUser,
  refreshAccessToken,
  signupUser,
} from "../controller/auth";

const router = express.Router();

router.route("/signup").post(SchemaValidater(signupSchema), signupUser);
router.route("/login").post(SchemaValidater(loginSchema), loginUser);
router.route("/refresh-token").get(refreshAccessToken);

router.use(verifyAuth);
router.route("/logout").get(logoutUser);

export default router;
