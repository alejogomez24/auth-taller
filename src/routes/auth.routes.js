const express = require("express");
const { signToken } = require("../middlewares/auth.middleware");

const router = express.Router();

function validateCredentials({ user, password }) {
  if (user === "ADMIN" && password === "ADMIN") {
    return { user: "ADMIN", role: "ADMIN" };
  }
  if (user === "USER" && password === "USER") {
    return { user: "USER", role: "USER" };
  }
  return null;
}

router.post("/login", (req, res) => {
  const { user, password } = req.body || {};
  const validated = validateCredentials({ user, password });

  if (!validated) {
    return res.status(400).json({ message: "invalid credentials" });
  }

  const jwt = signToken({ user: validated.user, role: validated.role });
  return res.status(200).json({ Token: `Token ${jwt}` });
});

module.exports = router;
