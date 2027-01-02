import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import { priceRouter } from "./routes/price.routes";

export const app = express();

app.use(cors());
app.use(express.json());

app.use((req: Request, res: Response, next: NextFunction) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "DapurWawa API is running" });
});

app.use("/prices", priceRouter);

app.use((req: Request, res: Response) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((error: any, req: Request, res: Response, next: NextFunction) => {
  if (error.type === "entity.parse.failed") {
    res.status(400).json({ error: "Invalid JSON body" });
    return;
  }
  console.error(error);
  res.status(500).json({ error: "Internal server error" });
});
