let CryptoJS = require("crypto-js");
import dotenv from "dotenv";
dotenv.config();

const ENCRYPTION_KEY = process.env.PAYLOAD_ENCRYPTION_KEY;
export const encryptPayload = (payload: any) => {
  if (!payload || typeof payload !== "object") {
    throw new Error("Payload must be a non-null object.");
  }
  try {
    const jsonString = JSON.stringify(payload);
    return CryptoJS.AES.encrypt(jsonString, ENCRYPTION_KEY).toString();
  } catch (error) {
    console.error("Encryption failed:", error);
    throw new Error("Failed to encrypt the payload.");
  }
};
