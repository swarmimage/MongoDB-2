import express from "express";
import { orderRoutes } from "./routes/order.routes.js";
import { connectDB } from "./db/db.js";
import dns from "dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();

app.use(express.json());

app.use("/orders", orderRoutes());

connectDB();

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
