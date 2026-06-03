const express = require("express");
const cors = require("cors");

const documentRoutes = require("./routes/document.routes");

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "*",
    credentials: true,
  })
);

app.use(express.json());

app.use(express.static("public"));

app.get("/", (req, res) => {
  res.send("Collaborative document backend running");
});

app.use("/api/documents", documentRoutes);

module.exports = app;