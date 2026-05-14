/** @type {Map<string, { email: string, active: boolean }>} */
const users = new Map();

/** @type {Map<string, { code: string, expiresAt: number }>} */
const otpByEmail = new Map();

export function getOrCreateUser(email) {
  let user = users.get(email);
  if (!user) {
    user = { email, active: false };
    users.set(email, user);
  }
  return user;
}

export function setOtp(email, code, expiresAt) {
  otpByEmail.set(email, { code, expiresAt });
}

export function getOtp(email) {
  return otpByEmail.get(email);
}

export function deleteOtp(email) {
  otpByEmail.delete(email);
}

export function activateUser(email) {
  const user = getOrCreateUser(email);
  user.active = true;
  return user;
}
