import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import morgan from "morgan";
import path from "path";
import cors from "cors";
import history from "connect-history-api-fallback";
import cookieParser from "cookie-parser";
import { fileURLToPath } from "url";
import methodOverride from "method-override";

import UserRouter from "./controllers/UserController.js";
import BarController from "./controllers/BarController.js";
import beerWithMe from "./controllers/BeerWithMePostController.js";
import ReviewController from "./controllers/ReviewController.js";
import AuthRouter from "./controllers/AuthController.js";
import { createServer } from "http";
import { initChat } from "./chat.js";
import globalErrorHandler from "./middleware/ErrorHandler.js";
import AppError from "./utils/AppError.js";

const mongoURI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/BeerWithMeDB";
const port = process.env.PORT || 3000;
const vers = "v2";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

mongoose
  .connect(mongoURI)
  .catch((err) => {
    console.error(`Failed to connect to MongoDB with URI: ${mongoURI}`);
    console.error(err.stack);
    process.exit(1);
  })
  .then(() => {
    console.log(`Connected to MongoDB with URI: ${mongoURI}`);
  });

const app = express();
const httpServer = createServer(app);
initChat(httpServer);

app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
} else {
  app.use(morgan("combined"));
}

const corsOptions = {
  origin:
    process.env.NODE_ENV === "production"
      ? "http://localhost:3000"
      : "http://localhost:3001" && "http://localhost:5173",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};
app.use(cors(corsOptions));

app.get("/api", (req, res) => {
  res.json({ message: "Welcome to your backend API!" });
});

app.use(`/api/${vers}/users`, UserRouter);
app.use(`/api/${vers}/bars`, BarController);
app.use(`/api/${vers}/beerwithme`, beerWithMe);
app.use(`/api/${vers}/reviews`, ReviewController);
app.use(`/api/${vers}/auth`, AuthRouter);

app.all('/api/*', (req, res, next) => {
    next(new AppError(`Bad request with ${req.originalUrl} on this server!`, 400));
});
const root = path.resolve(__dirname, "..");
const clientDist = path.join(root, "client", "dist");

app.use(history());
app.use(express.static(clientDist));

app.all("/api/*", (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

app.use(globalErrorHandler);

httpServer.listen(port, () => {
  const env = app.get("env");
  console.log(`Express server listening on port ${port}, in ${env} mode`);
  console.log(`Backend: http://localhost:${port}/api/${vers}`);
  console.log(`Frontend: http://localhost:${port}/`);
});

export default app;
