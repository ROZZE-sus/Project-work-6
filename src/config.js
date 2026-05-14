export function getConfig() {
  const PORT = Number(process.env.PORT) || 3000;
  const JWT_SECRET = process.env.JWT_SECRET;
  const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";
  const OTP_TTL_MS = Number(process.env.OTP_TTL_MS) || 10 * 60 * 1000;
  const OTP_LENGTH = Math.min(12, Math.max(4, Number(process.env.OTP_LENGTH) || 6));
  const isProduction = process.env.NODE_ENV === "production";

  if (!JWT_SECRET || JWT_SECRET.length < 16) {
    throw new Error("Set JWT_SECRET in .env (at least 16 characters).");
  }

  return {
    PORT,
    JWT_SECRET,
    JWT_EXPIRES_IN,
    OTP_TTL_MS,
    OTP_LENGTH,
    isProduction,
  };
}
