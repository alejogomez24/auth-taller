const express = require("express");
const { auth } = require("../middlewares/auth.middleware");

const router = express.Router();

router.get("/request", auth, (req, res) => {
  const role = req.user?.role;

  if (role === "ADMIN") {
    return res.status(200).json({ message: "Hi from ADMIN" });
  }

  if (role === "USER") {
    return res.status(200).json({ message: "Hi from USER" });
  }

  return res.status(401).json({ message: "You're not allowed to do this" });
});

module.exports = router;
