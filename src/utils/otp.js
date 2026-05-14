import crypto from "crypto";

export function generateOtpDigits(length) {
  const max = 10 ** length;
  const n = crypto.randomInt(0, max);
  return String(n).padStart(length, "0");
}
