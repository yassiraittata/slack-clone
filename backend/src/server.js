import express from "express";
import cors from "cors";
import env from "./config/env.js";
import connectDB from "./config/db.js";
import { clerkMiddleware } from "@clerk/express";
import { serve } from "inngest/express";
import {  inngest } from "./config/inngest.js";

const app = express();

app.use(clerkMiddleware());
app.use(cors());
app.use(express.json());

app.use(
  "/api/inngest",
  serve({
    client: inngest,
    functions: functions,
  })
);

const PORT = env.PORT;

connectDB();
app.listen(PORT, () =>
  console.log(`App is starting on: http://localhost:${PORT}`)
);
