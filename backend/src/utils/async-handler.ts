import { Request, Response, NextFunction } from "express";
import { ApiError } from "./api-error";

type RequestHandler = (
  req: Request,
  res: Response,
  next: NextFunction,
) => Promise<any> | void;

const asyncHandler = (
  requestHandler: RequestHandler,
): ((req: Request, res: Response, next: NextFunction) => void) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await requestHandler(req, res, next);
    } catch (err: any) {
      next(err);
      throw new ApiError(500, "Internal Server Error");
    } finally {
    }
  };
};

export { asyncHandler };
