import { z } from "zod";
import { CookieOptions } from "express";
import { User } from "../models/user";
import { ApiError } from "./api-error";

const generateBaseUsername = (name: string = "Guest"): string => {
  return name.toLowerCase().replace(/[^a-z0-9]/g, "");
};

const generateSuffix = (): string => {
  return Math.floor(100 + Math.random() * 900).toString();
};

export const generateUniqueUsername = async (
  name: string,
  attempt = 0,
): Promise<string> => {
  const MAX_ATTEMPTS = 10;

  if (attempt > MAX_ATTEMPTS) {
    throw new Error("Unable to generate unique username. Try again.");
  }

  const baseUsername = generateBaseUsername(name);

  // First attempt without suffix
  const username =
    attempt === 0 ? baseUsername : `${baseUsername}${generateSuffix()}`;

  const existingUser = await User.findOne({ username }).lean();

  if (!existingUser) {
    return username;
  }
  return generateUniqueUsername(name, attempt + 1);
};

export const generateOTP = (): string => {
  const otp = Math.floor(100000 + Math.random() * 900000);
  const otpString = otp.toString();
  return otpString;
};

export const accessTokenOptions: CookieOptions = {
  httpOnly: false,
  secure: true,
  sameSite: "lax",
  domain: process.env.DOMAIN,
  maxAge: 15 * 60 * 1000,
  path: "/",
};

export const refreshTokenOptions: CookieOptions = {
  ...accessTokenOptions,
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

export const logoutCookiesOptions: CookieOptions = {
  httpOnly: false,
  secure: true,
  sameSite: "lax",
  domain: process.env.DOMAIN,
  expires: new Date(0),
};

export async function FormSchemaValidation(
  schema: z.ZodSchema<any>,
  data: any,
) {
  const body = JSON.parse(JSON.stringify(data));

  const result = schema.safeParse(body);

  if (!result.success) {
    const error = result.error.issues[0];

    const field = error.path.join(".");
    console.log(`${field} - ${error.message}`);

    throw new ApiError(400, `${field} - ${error.message}`);
  }

  return result.data;
}
