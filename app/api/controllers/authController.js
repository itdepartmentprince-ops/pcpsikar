import * as loginModel from "../models/loginModel.js";
import {
  SESSION_COOKIE_NAME,
  TOKEN_TTL_SECONDS,
  signSessionToken,
  verifyPassword,
} from "../utils/cryptoAuth.js";

function toSafeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    username: user.username,
    role: user.role,
    status: user.status,
    last_login_at: user.last_login_at || null,
  };
}

export async function login(req, res, next) {
  try {
    const body = req.body || {};
    const identifier = body.identifier ?? body.email ?? body.username ?? "";
    const password = body.password ?? "";

    if (!String(identifier).trim() || !String(password)) {
      return res.status(400).json({
        success: false,
        message: "Email/Username and password are required.",
      });
    }

    const user = await loginModel.findByIdentifier(identifier);
    if (!user || !verifyPassword(password, user.password)) {
      return res.status(401).json({
        success: false,
        message: "Invalid email/username or password.",
      });
    }

    if (user.status !== "active") {
      return res.status(403).json({
        success: false,
        message: "This admin account is inactive. Contact Super Admin.",
      });
    }

    await loginModel.touchLastLogin(user.id);
    const token = signSessionToken(user);

    const isHttps =
      req.secure ||
      String(req.headers["x-forwarded-proto"] || "")
        .split(",")[0]
        .trim() === "https";
    const forceSecure = process.env.FORCE_SECURE_COOKIE;
    const useSecureCookie =
      forceSecure === "true"
        ? true
        : forceSecure === "false"
          ? false
          : isHttps;

    res.cookie(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: useSecureCookie,
      path: "/",
      maxAge: TOKEN_TTL_SECONDS * 1000,
    });

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      user: toSafeUser(user),
    });
  } catch (err) {
    next(err);
  }
}

export async function logout(_req, res) {
  res.clearCookie(SESSION_COOKIE_NAME, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });
  return res.status(200).json({
    success: true,
    message: "Signed out successfully.",
  });
}

export async function me(req, res) {
  return res.status(200).json({
    success: true,
    user: req.adminUser,
  });
}

export async function changePassword(req, res, next) {
  try {
    const { currentPassword, newPassword } = req.body || {};
    if (!currentPassword || !newPassword || String(newPassword).length < 6) {
      return res.status(400).json({
        success: false,
        message: "Current password and a new password (min 6 characters) are required.",
      });
    }

    const record = await loginModel.findWithPasswordById(req.adminUser.id);
    if (!record || !verifyPassword(currentPassword, record.password)) {
      return res.status(400).json({
        success: false,
        message: "Current password is incorrect.",
      });
    }

    await loginModel.updateUser(req.adminUser.id, { password: newPassword });
    return res.status(200).json({
      success: true,
      message: "Password updated successfully.",
    });
  } catch (err) {
    next(err);
  }
}
