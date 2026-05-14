import { Router } from "express";
import { createAuthController } from "../controllers/authController.js";

export function createAuthRoutes(config) {
  const router = Router();
  const auth = createAuthController(config);

  router.post("/send-otp", (req, res) => auth.sendOtp(req, res));
  router.post("/verify-otp", (req, res) => auth.verifyOtp(req, res));

  return router;
}
