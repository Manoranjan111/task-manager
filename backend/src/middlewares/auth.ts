import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { User } from "../models/user";
import { ApiError } from "../utils/api-error.js";

export const verifyAuth = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const token =
      req.cookies?.access_token ||
      req.header("Authorization")?.replace("Bearer ", "");

    const refresh_token =
      req.cookies?.refresh_token || req.header("x-refresh-token");
    
    if (!token) {
      throw new ApiError(401, "Unauthorized request");
    }

    if (!refresh_token) {
      throw new ApiError(403, "refresh Token is not available into cookies");
    }

    const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET!);

    const user: any = decodedToken;

    if (!user) {
      throw new ApiError(401, "Invalid Access Token");
    }

    const existUser = await User.findById(user.user_id).select("+sessions");

    if (!existUser) {
      throw new ApiError(404, "User not Found");
    }

    const session = existUser.sessions.find(
      (session) => session.token === refresh_token
    );

    if (!session) {
      throw new ApiError(403, "Invalid Session");
    }

    req.user = user;
    next();
  } catch (error: any) {
    next(new ApiError(401, error?.message || "Invalid access token"));
  }
};
