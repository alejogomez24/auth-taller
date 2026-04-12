const jwt = require("jsonwebtoken");

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error(
      "JWT_SECRET is not set. Define it as an environment variable."
    );
  }
  return secret;
}

function signToken(payload) {
  return jwt.sign(payload, getJwtSecret(), { expiresIn: "1h" });
}

/** Supports Authorization: Token <jwt>, Bearer <jwt>, and Bearer Token <jwt>. */
function extractAuthToken(req) {
  const header = req.get("authorization");
  if (!header) return null;

  const [scheme, ...rest] = header.split(" ");
  if (!scheme || rest.length === 0) return null;

  const raw = rest.join(" ").trim();
  if (!raw) return null;

  const s = scheme.toLowerCase();
  if (s === "bearer") {
    if (raw.toLowerCase().startsWith("token ")) {
      return raw.slice("token ".length).trim();
    }
    return raw;
  }

  if (s === "token") {
    if (raw.toLowerCase().startsWith("token ")) {
      return raw.slice("token ".length).trim();
    }
    return raw;
  }

  return null;
}

function auth(req, res, next) {
  const token = extractAuthToken(req);
  if (!token) {
    return res.status(401).json({ message: "You're not allowed to do this" });
  }

  try {
    const payload = jwt.verify(token, getJwtSecret());
    req.user = payload;
    return next();
  } catch {
    return res.status(401).json({ message: "You're not allowed to do this" });
  }
}

module.exports = {
  getJwtSecret,
  signToken,
  extractAuthToken,
  auth,
};
