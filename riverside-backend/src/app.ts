import cors from "cors";
import express from "express";
import type { NextFunction, Request, Response } from "express";
import helmet from "helmet";
import morgan from "morgan";
import authRoutes from "./routes/auth.routes";
import membersRoutes from "./routes/members.routes";
import bookingsRoutes from "./routes/bookings.routes";
import donationsRoutes from "./routes/donations.routes";
import resourcesRoutes from "./routes/resources.routes";
import campaignsRoutes from "./routes/campaigns.routes";
import programmesRoutes from "./routes/programmes.routes";
import reportsRoutes from "./routes/reports.routes";
import staffRoutes from "./routes/staff.routes";
import notificationsRoutes from "./routes/notifications.routes";
import profileRoutes from "./routes/profile.routes";
import { malformedJsonHandler } from "./middleware/json-error";

const app = express();

app.use(helmet());
const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(",").map((origin) => origin.trim())
  : "*";

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);
app.use(express.json());
app.use(malformedJsonHandler);
app.use(morgan("dev"));

app.get("/health", (_req, res) => res.json({ status: "ok" }));

app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/members", membersRoutes);
app.use("/api/bookings", bookingsRoutes);
app.use("/api/donations", donationsRoutes);
app.use("/api/resources", resourcesRoutes);
app.use("/api/campaigns", campaignsRoutes);
app.use("/api/programmes", programmesRoutes);
app.use("/api/reports", reportsRoutes);
app.use("/api/staff", staffRoutes);
app.use("/api/notifications", notificationsRoutes);

app.use((_req, res) => res.status(404).json({ error: "Not found" }));

// Express 4 only reaches this with four arguments. Async route rejections are
// forwarded here by wrapAsync, so a failed database call cannot hang a request.
app.use(
  (error: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (res.headersSent) return next(error);
    console.error("Unhandled request error", error);
    return res.status(500).json({ error: "Internal server error" });
  },
);

export default app;
