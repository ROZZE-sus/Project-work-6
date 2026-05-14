import crypto from "crypto";
import { isValidEmail, normalizeEmail } from "../utils/email.js";
import { generateOtpDigits } from "../utils/otp.js";
import {
  activateUser,
  deleteOtp,
  getOrCreateUser,
  getOtp,
  setOtp,
} from "../store/memoryStore.js";
import { signAccessToken } from "./tokenService.js";

export function sendOtp(rawEmail, config) {
  const email = normalizeEmail(rawEmail);
  if (!isValidEmail(email)) {
    return { ok: false, status: 400, error: "Invalid email" };
  }

  const code = generateOtpDigits(config.OTP_LENGTH);
  const expiresAt = Date.now() + config.OTP_TTL_MS;

  setOtp(email, code, expiresAt);
  getOrCreateUser(email);

  console.log(`[OTP] ${email} -> ${code} (expires in ${config.OTP_TTL_MS} ms)`);

  return {
    ok: true,
    body: {
      message: "OTP sent",
      ...(config.isProduction ? {} : { _dev_code: code }),
    },
  };
}

export function verifyOtp(rawEmail, rawCode, config) {
  const email = normalizeEmail(rawEmail);
  const code = String(rawCode ?? "").trim();

  if (!isValidEmail(email)) {
    return { ok: false, status: 400, error: "Invalid email" };
  }
  if (!code || code.length !== config.OTP_LENGTH || !/^\d+$/.test(code)) {
    return { ok: false, status: 400, error: "Invalid code format" };
  }

  const record = getOtp(email);
  if (!record) {
    return {
      ok: false,
      status: 400,
      error: "No OTP for this email. Request a new code.",
    };
  }
  if (Date.now() > record.expiresAt) {
    deleteOtp(email);
    return { ok: false, status: 400, error: "OTP expired" };
  }
  if (!crypto.timingSafeEqual(Buffer.from(record.code), Buffer.from(code))) {
    return { ok: false, status: 401, error: "Invalid code" };
  }

  deleteOtp(email);
  const user = activateUser(email);

  const token = signAccessToken({
    secret: config.JWT_SECRET,
    expiresIn: config.JWT_EXPIRES_IN,
    email,
  });

  return {
    ok: true,
    body: {
      token,
      tokenType: "Bearer",
      expiresIn: config.JWT_EXPIRES_IN,
      user: { email: user.email, active: user.active },
    },
  };
}
