import { Request, Response } from "express";
var bcrypt = require("bcryptjs");
var jwt = require("jsonwebtoken");
import { User } from "../models/user";
import { ApiError } from "../utils/api-error";
import { asyncHandler } from "../utils/async-handler";
import {
  accessTokenOptions,
  generateOTP,
  generateUniqueUsername,
  logoutCookiesOptions,
  refreshTokenOptions,
} from "../utils";
import { ApiResponse } from "../utils/api-response";
import { encryptPayload } from "../utils/encrypt-payload";

const generateAccessAndRefreshTokens = async (req: any, user_id: string) => {
  try {
    const user = await User.findById(user_id);
    if (!user) {
      throw new ApiError(400, "Invalid userId");
    }

    const access_token = jwt.sign(
      { user_id: user._id },
      process.env.ACCESS_TOKEN_SECRET!,
      { expiresIn: process.env.ACCESS_TOKEN_EXPIRY! },
    );
    const refresh_token = jwt.sign(
      { user_id: user._id },
      process.env.REFRESH_TOKEN_SECRET!,
      { expiresIn: process.env.REFRESH_TOKEN_EXPIRY! },
    );
    await User.findByIdAndUpdate(
      user_id,
      {
        $push: {
          sessions: {
            token: refresh_token,
            ip_address: req.ip,
            user_agent: req.headers["user-agent"],
            expire_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          },
        },
      },
      { new: true },
    );

    return { access_token, refresh_token };
  } catch (error: any) {
    throw new ApiError(
      500,
      "Something went wrong while generating refresh and access token",
    );
  }
};

const signupUser = asyncHandler(async (req: Request, res: Response) => {
  const { name, phone_number, password, email } = req.body;
  if (email) {
    const existEmail = await User.findOne({ email }).lean();
    if (existEmail) {
      if (existEmail.is_email_verified) {
        throw new ApiError(409, "Duplicate Email");
      } else {
        const OTP = generateOTP();
        await User.findByIdAndUpdate(
          existEmail._id,
          {
            verification_code: OTP,
            verification_code_expire: new Date(Date.now() + 10 * 60 * 1000),
          },
          { new: true },
        );
        return res.status(200).json(new ApiResponse(200, null, "OTP sent"));
      }
    }
  }

  const existMobileNumber = await User.findOne({ phone_number }).lean();

  if (existMobileNumber) {
    if (existMobileNumber.is_phone_number_verified) {
      throw new ApiError(409, "Duplicate Mobile Number");
    }
  }

  const hashedPassword = bcrypt.hashSync(password, 10);
  const username = await generateUniqueUsername(name);
  const newUser = {
    ...req.body,
    username,
    hashed_password: hashedPassword,
    is_email_verified: true,
  };

  const savedUser = await User.create(newUser);

  const { access_token, refresh_token } = await generateAccessAndRefreshTokens(
    req,
    savedUser._id.toString(),
  );

  const payload = encryptPayload({
    user_id: savedUser._id.toString(),
    name: savedUser.name,
    username: savedUser.username,
    access_token,
    refresh_token,
  });

  return res
    .status(200)
    .cookie("access_token", access_token, accessTokenOptions)
    .cookie("refresh_token", refresh_token, refreshTokenOptions)
    .json(
      new ApiResponse(200, payload, "user signup & Logged In Successfully"),
    );
});

const loginUser = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const existUser = await User.findOne({ email })
    .select("+hashed_password")
    .lean();

  if (!existUser) {
    throw new ApiError(404, "User not Exist");
  }

  if (!existUser.is_active) {
    throw new ApiError(403, "User is Deactivated");
  }

  if (existUser.is_blocked) {
    throw new ApiError(403, "You are blocked contact our admin");
  }

  const verifyPassword = bcrypt.compareSync(
    password,
    existUser.hashed_password,
  );

  if (!verifyPassword) {
    throw new ApiError(400, "Invalid Credential");
  }

  const { access_token, refresh_token } = await generateAccessAndRefreshTokens(
    req,
    existUser._id.toString(),
  );

  res.clearCookie("access_token");
  res.clearCookie("refresh_token");

  const payload = encryptPayload({
    user_id: existUser._id.toString(),
    name: existUser.name,
    username: existUser.username,
    access_token,
    refresh_token,
  });

  return res
    .status(200)
    .cookie("access_token", access_token, accessTokenOptions)
    .cookie("refresh_token", refresh_token, refreshTokenOptions)
    .json(new ApiResponse(200, payload, "user Logged In Successfully"));
});

const logoutUser = asyncHandler(async (req: Request, res: Response) => {
  const user_id = req.user.user_id;
  await User.findByIdAndUpdate(
    user_id,
    {
      refresh_token: null,
    },
    { new: true },
  );

  return res
    .status(200)
    .clearCookie("access_token", logoutCookiesOptions)
    .clearCookie("refresh_token", logoutCookiesOptions)
    .json(new ApiResponse(200, null, "User logged Out"));
});

const refreshAccessToken = asyncHandler(async (req: Request, res: Response) => {
  const incomingRefreshToken =
    req.cookies?.refresh_token ||
    req.header("Authorization")?.replace("Bearer ", "");

  if (!incomingRefreshToken) {
    throw new ApiError(401, "unauthorized request");
  }
  const decodedToken = jwt.verify(
    incomingRefreshToken,
    process.env.REFRESH_TOKEN_SECRET,
  );

  const existUser = await User.findById(decodedToken?.user_id).select(
    "+sessions",
  );

  if (!existUser) {
    throw new ApiError(401, "Invalid refresh token");
  }

  if (
    !existUser.sessions.find(
      (session) => session.token !== incomingRefreshToken,
    )
  ) {
    throw new ApiError(403, "Invalid Session");
  }

  const { access_token, refresh_token } = await generateAccessAndRefreshTokens(
    req,
    existUser._id.toString(),
  );
  res.clearCookie("access_token");
  res.clearCookie("refresh_token");

  const payload = encryptPayload({
    access_token,
    refresh_token,
  });

  return res
    .status(200)
    .cookie("access_token", access_token, accessTokenOptions)
    .cookie("refresh_token", refresh_token, refreshTokenOptions)
    .json(new ApiResponse(200, payload, "token refresh successfully"));
});

export { signupUser, loginUser, logoutUser, refreshAccessToken };
