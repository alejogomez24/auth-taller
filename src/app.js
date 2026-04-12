const express = require("express");
const authRoutes = require("./routes/auth.routes");
const requestRoutes = require("./routes/request.routes");

const app = express();
app.use(express.json());

app.get("/", (_req, res) => {
  res.status(200).json({
    ok: true,
    message: "Auth/Roles API is running",
    endpoints: ["GET /health", "POST /login", "GET /request"],
  });
});

app.get("/health", (_req, res) => {
  res.status(200).json({ ok: true });
});

app.use("/", authRoutes);
app.use("/", requestRoutes);

module.exports = { app };
