import express from "express";
const router = express.Router();

import { getFolders, getFolderById, createFile } from "#db/queries";

router.get("/", async (req, res, next) => {
  try {
    const folders = await getFolders();
    res.send(folders);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const folder = await getFolderById(req.params.id);

    if (!folder) {
      return res.status(404).send("Folder not found - even Spider-Man couldn't locate it!");
    }

    res.send(folder);
  } catch (err) {
    next(err);
  }
});

router.post("/:id/files", async (req, res, next) => {
  try {
    const folder = await getFolderById(req.params.id);
    if (!folder) {
      return res.status(404).send("Folder not found - even Spider-Man couldn't locate it!");
    }

    if (!req.body) {
      return res.status(400).send("Missing request body - Spider-Man needs more info!");
    }
    const { name, size } = req.body;

    if (!name || !size) {
      return res.status(400).send("Missing required fields: need both name and size!");
    }

    const newFile = await createFile(req.params.id, name, size);
    res.status(201).send(newFile);
  } catch (err) {
    next(err);
  }
});

export default router;