import express from "express";
import http from "http";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import compression from "compression";
import cors from "cors";
import mongoose from "mongoose";
import router from "./router";


const app = express();

app.use(cors({ credentials: true }));
app.use(cookieParser());
app.use(compression());
app.use(bodyParser.json());
app.use("/", router());

const MONGO_URI = "mongodb://127.0.0.1:27017/testDB";

mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((error: Error) => console.log(error));

const server = http.createServer(app);

server.listen(8000, () => {
  console.log("🚀 Server is running on http://localhost:8000");
});