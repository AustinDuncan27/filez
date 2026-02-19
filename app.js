import express from "express";
const app = express();

app.use(express.json());

import filesRouter from "#api/files";
import foldersRouter from "#api/folders";

app.use("/files", filesRouter);
app.use("/folders", foldersRouter);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status ?? 500).send(err.message ?? "Something went wrong on Spider-Man's server! 🕷️");
});

export default app;