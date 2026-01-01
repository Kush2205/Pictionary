import { WebSocket } from "ws";
import { RoomHandler } from "./RoomHandler/roomhandler";
export class ConnectionHandler{
    private ws: WebSocket;
    
    constructor(ws: WebSocket){
        this.ws = ws;
        this.initialize();
    }

    private initialize(){
        this.ws.on("message" , (data) => {
            try {
                const message = JSON.parse(data.toString());
                const roomHandler = new RoomHandler(this.ws , message.payload?.userId);
                switch(message.type){
                    case "createRoom":
                        roomHandler.createRoom(message.payload.roomId, message.payload.userId, message.payload.userName);
                        break;
                    
                    case "joinRoom":
                        roomHandler.joinRoom(message.payload.roomId, message.payload.userId, message.payload.userName);
                        break;
                    
                    case "startGame":
                        roomHandler.startGame(message.payload.roomId);
                        break;
                    
                    case "guessWord":
                        roomHandler.checkGuess(message.payload.roomId, message.payload.userId, message.payload.guess);
                        break;

                    case "nextRound":
                        roomHandler.nextRound(message.payload.roomId);
                        break;
                    
                    case "drawData":
                        roomHandler.broadcastDrawData(message.payload.roomId, message.payload.drawData);
                        break;
                    default:
                        this.ws.send(JSON.stringify({type: 'error', message: 'Unknown message type'}));
                }
            } catch (error) {
                this.ws.send(JSON.stringify({type: 'error', message: 'Invalid message format'}));
            }
        });
    };
};