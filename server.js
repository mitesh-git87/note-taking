require("dotenv").config();

const http = require("http");
const { Server } = require("socket.io");

const app = require("./src/app");
const connectDB = require("./src/config/db");
const documentSocket = require("./src/socket/document.socket");

const PORT = process.env.PORT || 3000;

connectDB();

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || "*",
    methods: ["GET", "POST", "PATCH", "DELETE"],
  },
});

documentSocket(io);

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});