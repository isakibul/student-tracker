import express, { NextFunction, Request, Response } from "express";
import env from "./config/env";
import connectDatabase from "./db";
import authenticate from "./middleware/authenticate";
import routes from "./routes";
import { AppError } from "./utils/error";

const app = express();
const PORT = env.port;

app.use(express.json());
app.use(routes);

app.get("/private", authenticate, (req: Request, res: Response) => {
  console.log(req.user);
  return res.status(200).json({ message: "Iam private!" });
});

app.use((err: AppError, _req: Request, res: Response, _next: NextFunction) => {
  const status = err.status ? err.status : 500;
  const message = err.message ? err.message : "Server error occurred";
  res.status(status).json({ message });
});

const dbConnectionString = env.mongodbUri;

if (!dbConnectionString) {
  console.error("MONGODB_URI is not defined in environment variables");
  process.exit(1);
}

connectDatabase(dbConnectionString)
  .then(async () => {
    app.listen(PORT, () => {
      console.log(`Serving on port ${PORT}`);
    });
  })
  .catch((err: unknown) => {
    console.error("Error connecting to MongoDB:", err);
  });
