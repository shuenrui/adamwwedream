// server.js
const path = require("path");
const express = require("express");
const app = express();
const http = require("http").createServer(app);
const { Server } = require("socket.io");
const io = new Server(http, {
  cors: { origin: "*" }
});

const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

io.on("connection", (socket) => {
  socket.on("join-room", (room) => {
    const roomName = room || "office";
    socket.join(roomName);
    socket.data.room = roomName;
    socket.emit("joined", { room: roomName });
  });

  socket.on("boss-trigger", (payload) => {
    const roomName = payload?.room || socket.data.room || "office";
    io.to(roomName).emit("boss-action", payload);
  });
});

http.listen(PORT, () => {
  console.log(`Boss Entrance server running on http://localhost:${PORT}`);
});
