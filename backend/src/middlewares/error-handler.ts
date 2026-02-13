import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/api-error";

const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  console.error(err);
  console.log("Error type:", err.constructor.name);
  if (err instanceof ApiError || err.name === "ApiError") {
    const { statusCode, message, success = false, errors = [] } = err;
    return res.status(statusCode!).json({
      success,
      error: message,
      errors,
    });
  }

  res.status(500).json({
    success: false,
    message: "Internal Server Error",
    error: err.message,
  });
};

export { errorHandler };
