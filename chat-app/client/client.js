import net from "net";
import readline from "readline/promises";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const socket = net.createConnection(
  // will return a stream of data
  {
    host: "127.0.0.1",
    port: 3000,
  },
  async () => {
    console.log("Connected to server");
    const message = await rl.question("Enter your message: ");
    socket.write(message);
  },
);

socket.on("data", (data) => {
  console.log(`Message from server: ${data}`);
});

socket.on("end", () => {
  console.log("Connection closed");
});
