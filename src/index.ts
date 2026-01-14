import express, { Application, Request, Response } from "express";

const app: Application = express();
const PORT: number = Number(process.env.PORT) || 3000;

app.get("/", (req: Request, res: Response) => {
  res.send("Hello, World!");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

// "test": "echo \"Error: no test specified\" && exit 1"
