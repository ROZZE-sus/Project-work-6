import { sendOtp, verifyOtp } from "../services/authService.js";

export function createAuthController(config) {
  return {
    sendOtp(req, res) {
      const result = sendOtp(req.body?.email, config);
      if (!result.ok) {
        return res.status(result.status).json({ error: result.error });
      }
      return res.status(200).json(result.body);
    },

    verifyOtp(req, res) {
      const result = verifyOtp(req.body?.email, req.body?.code, config);
      if (!result.ok) {
        return res.status(result.status).json({ error: result.error });
      }
      return res.status(200).json(result.body);
    },
  };
}
