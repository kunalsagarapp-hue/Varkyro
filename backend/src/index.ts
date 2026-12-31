require("dotenv").config();
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import { connectDB } from "./config/db";
import { verifyMailer } from "./config/mailer";
import aiRouter from "./Router/aiRoutes";
import authRouter from "./Router/authRoutes";
import billingRouter, { shipRouter, uploadRouter } from "./Router/billingRoutes";
import { serveSite } from "./controllers/shipController";
import { webhook } from "./controllers/billingController";
import { requireDb } from "./middleware/requireDb";

const app = express();
const PORT = process.env.PORT || 3000;

void connectDB();
if (!process.env.VERCEL) void verifyMailer();

// Allow the deployed frontend (Netlify) plus local dev. FRONTEND_URL may list
// several comma-separated origins. Credentials are enabled because the OAuth
// flow sets a state cookie on this backend domain; API calls use Bearer tokens.
const allowedOrigins = [
  ...(process.env.FRONTEND_URL || "http://localhost:5173")
    .split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean),
  "http://localhost:5173",
  "http://127.0.0.1:5173",
];
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin.replace(/\/+$/, ""))) {
        callback(null, true);
      } else {
        callback(null, false);
      }
    },
    credentials: true,
  })
);
app.use(cookieParser());
// Razorpay signs the exact bytes it sends, so the webhook reads the raw body.
app.post("/api/billing/webhook", express.raw({ type: "application/json" }), requireDb, webhook);
// Image attachments travel as base64 inside generation requests.
app.use(express.json({ limit: "30mb" }));

app.get("/", (_req, res) => {
  res.send("Api Working...");
});

app.use("/api", aiRouter);
app.use("/api/auth", requireDb, authRouter);
app.use("/api/billing", requireDb, billingRouter);
app.use("/api/uploads", uploadRouter);
app.use("/api", requireDb, shipRouter);
// Published sites (static builds stored in R2).
app.get(["/s/:slug", "/s/:slug/*"], serveSite);

process.on("unhandledRejection", (reason) => {
  console.error("Unhandled promise rejection:", reason);
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


export default app;
