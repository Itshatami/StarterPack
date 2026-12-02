import express from "express";
import swaggerConfig from "./src/config/swagger.config.js";
import AllExpceptionHandler from "./src/common/exception/all-exception.handler.js";
import NotFoundHandler from "./src/common/exception/not-found.handler.js";
import AppRouter from "./src/module/app.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import AllExceptionHandler from "./src/common/exception/all-exception.handler.js";

const app = express();

// body-parser
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser(process.env.COOKIE_SECRET_KEY));

// Routes
app.use(AppRouter);

// swagger
swaggerConfig(app);

// notfound-handler
NotFoundHandler(app);

// error-handler
AllExceptionHandler.handle(app);

export default app;
