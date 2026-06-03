const express = require("express");

const {
  createDocument,
  getDocument,
  updateDocument,
  shareDocument,
  getVersionHistory,
} = require("../controllers/document.controller");

const router = express.Router();

router.post("/", createDocument);

router.get("/:id", getDocument);

router.patch("/:id", updateDocument);

router.post("/:id/share", shareDocument);

router.get("/:id/history", getVersionHistory);

module.exports = router;