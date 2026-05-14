import jwt from "jsonwebtoken";

export function signAccessToken({ secret, expiresIn, email }) {
  return jwt.sign({ sub: email, email, active: true }, secret, { expiresIn });
}
