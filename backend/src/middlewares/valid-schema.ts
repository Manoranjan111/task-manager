import { z } from 'zod';
import { Request, Response, NextFunction } from "express";
export function SchemaValidater(schema: z.ZodType<any>) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsedBody = req.body;
      schema.parse(parsedBody);
      console.log("schema validator pass")
      next();
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ errors: error.issues });
      } else {
        res.status(500).json({ message: 'Internal Server Error From Zod' });
      }
    }
  };
}
