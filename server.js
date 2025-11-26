import { createServer } from "http";
import { connectDb } from "./config/db.js";
import app from "./app.js";
import config from "./config/config.js";

const server = createServer(app);

connectDb();

server.listen(config.port, () => {
  console.log(`Server is running on port ${config.port}`);
});
