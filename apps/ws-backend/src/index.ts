import {WebSocketServer} from "ws";
import dotenv from 'dotenv'
import { ConnectionHandler } from "./connectionHandler";
dotenv.config();

const PORT = Number(process.env.WS_PORT || 6000);
const wss = new WebSocketServer({ port: PORT });

wss.on("connection", (ws) => {
    new ConnectionHandler(ws);
});
