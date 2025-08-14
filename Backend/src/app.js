import express from "express";
import { createServer } from "node:http";


import { Server } from "socket.io";

import mongoose from "mongoose";
import { connectToSocket } from "./controllers/socketManger.js";

import cors from "cors";

import userRoutes from "./routes/usersroutes.js";

const app = express();
const server = createServer(app);
const io = connectToSocket(server);


app.set("port", (process.env.PORT || 8000))

app.use(cors());
app.use(express.json({limit: "40kb"}));
app.use(express.urlencoded({limit: "40kb", extended: true}));

/*app.get("/home", (req, res) => {
    return res.json({"hello": "World"})
});*/

app.use("/api/v1/users", userRoutes);


const start = async() => {
 app.set("mongo_user")
     const connectionDb = await mongoose.connect("mongodb+srv://hrutikazoom:zoom@cluster0.rlfjenv.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0");

    console.log(`MONGO Connected DB Host : ${connectionDb.connection.host}`);     


    server.listen(app.get("port"), () => {
        console.log("LISTENIN ON PORT 8000")
    });

    
}
start();