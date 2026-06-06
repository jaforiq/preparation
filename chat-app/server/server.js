import net from "net";

const server = net.createServer();

server.on("connection", (socket) => {
  // socket is duplex communication channel so it can be used for both reading and writing messages
  // using socket.write() we can send data to the client
  // using socket.on("data") we can listen to incoming data from the client
  console.log("Client connected");
  socket.on("data", (data) => {
    // socket receives data from the client
    socket.write(data); // socket sends back the data to the client
  });
});

server.listen(3000, "127.0.0.1", () => {
  console.log("Server is listening on", server.address());
});
