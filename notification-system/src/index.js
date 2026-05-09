const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const http = require("http");
const { Server } = require("socket.io");

require("dotenv").config();

const logger = require("./middleware/logger");

const notificationRoutes = require("./routes/notificationRoutes");

const app = express();

app.use(cors());

app.use(express.json());

app.use(morgan("dev"));

app.use(logger);

app.use(
  "/api/v1/notifications",
  notificationRoutes
);

app.use(cors({
  origin: "http://localhost:5173"
}));

app.get("/", (req, res) => {

  res.send("Server Running");

});

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

io.on("connection", socket => {

  console.log("Client connected");

  socket.on("join-room", studentId => {

    socket.join(studentId);

  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {

  console.log(`Server running on ${PORT}`);

});