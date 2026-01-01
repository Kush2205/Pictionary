import WebSocket from "ws";
import * as RedisService from "../services/redisService";
import * as WordService from "../services/wordService";

let users: Map<string, WebSocket> = new Map();
let rooms: Map<string, Set<string>> = new Map();

export class RoomHandler {
    private ws: WebSocket;
    private userId?: string;
    constructor(ws: WebSocket, userId?: string) {
        this.ws = ws;

        if (userId) {
            users.set(userId, ws);

        }
    }

    public createRoom(roomId: string, userId: string, userName: string) {
        if (rooms.has(roomId)) {
            this.ws.send(JSON.stringify({ type: 'error', message: 'Room already exists' }));
            return;
        }
        RedisService.createRoom(roomId, userId, userName);
        RedisService.addUserToRoom(roomId, userId, userName);
        const leaderboard = RedisService.createLeaderboard(roomId);
        rooms.set(roomId, new Set([userId]));
        this.ws.send(JSON.stringify({ type: 'roomCreated', roomId, leaderboard }));
        this.userId = userId;

    };

    public async joinRoom(roomId: string, userId: string, userName: string) {
        if (rooms.has(roomId)) {
            rooms.get(roomId)?.add(userId);
            const roomData = await RedisService.getRoom(roomId);
            if (roomData.status !== 'waiting') {
                this.ws.send(JSON.stringify({ type: 'error', message: 'Game already started' }));
                return;
            }
            RedisService.addUserToRoom(roomId, userId, userName);
            const leaderboard = await RedisService.createLeaderboard(roomId);
            this.ws.send(JSON.stringify({ type: 'roomJoined', roomId, leaderboard }));
            console.log(rooms);
            this.userId = userId;
        } else {
            this.ws.send(JSON.stringify({ type: 'error', message: 'Room does not exist' }));
        }
    };

    public async startGame(roomId: string) {
        if (!rooms.has(roomId)) {
            this.ws.send(JSON.stringify({ type: 'error', message: 'Room does not exist' }));
            return;
        }
        const currRound = 1;
        const difficulty = 'easy';
        const word = WordService.getRandomWord(difficulty);
        const usersInRoom = rooms.get(roomId);

        if (!usersInRoom || usersInRoom.size === 0) {
            this.ws.send(JSON.stringify({ type: 'error', message: 'No users in room' }));
            return;
        }

        const usersArray = Array.from(usersInRoom);
        const randomIndex = Math.floor(Math.random() * usersArray.length);
        const drawerId = usersArray[randomIndex];

        await RedisService.updateRoom(roomId, {
            status: 'playing',
            currentRound: currRound.toString(),
            currWord: word,
            currDrawer: drawerId!,
            drawerIndex: randomIndex.toString(),
        });

        const drawerWs = users.get(drawerId!);
        if (drawerWs) {
            drawerWs.send(JSON.stringify({ type: 'youAreDrawer', word }));
        }

        for (const userId of usersInRoom) {
            if (userId !== drawerId) {
                const userWs = users.get(userId);
                if (userWs) {
                    userWs.send(JSON.stringify({ type: 'gameStarted', drawerId }));
                }
            }
        }
    };

    public async checkGuess(roomId: string, userId: string, guess: string) {
        const roomData = await RedisService.getRoom(roomId);
        const correctWord = roomData.currWord;
        const drawerId = roomData.currDrawer;
        if (userId === drawerId) {
            const userWs = users.get(userId);
            if (userWs) {
                userWs.send(JSON.stringify({ type: 'error', message: 'Drawer cannot guess' }));
            }
            return;
        };
        if (guess.toLowerCase() === correctWord!.toLowerCase()) {
            const usersInRoom = rooms.get(roomId);
            if (usersInRoom) {
                for (const uid of usersInRoom) {
                    const userWs = users.get(uid);
                    if (userWs) {

                        userWs.send(JSON.stringify({ type: 'correctGuess', userId, guess }));

                    }
                }
                this.updateUserScore(roomId, userId, 10);


            };
        } else {
            const userWs = users.get(userId);
            if (userWs) {
                userWs.send(JSON.stringify({ type: 'incorrectGuess', guess }));
            }
        }
    };

    private async getLeaderboard(roomId: string) {
        const leaderboard = await RedisService.getLeaderboard(roomId);
        return leaderboard;
    }

    private async updateUserScore(roomId: string, userId: string, points: number) {
        await RedisService.updateUserStats(roomId, userId, points);
        await RedisService.updateLeaderboard(roomId, userId, points);
    };

    public async nextRound(roomId: string) {
        const roomData = await RedisService.getRoom(roomId);
        let currRound = parseInt(roomData.currentRound!);
        const maxRounds = parseInt(roomData.maxRounds!);
        if (currRound >= maxRounds) {
            await RedisService.updateRoom(roomId, { status: 'ended' });
            const usersInRoom = rooms.get(roomId);
            if (usersInRoom) {
                for (const userId of usersInRoom) {
                    const userWs = users.get(userId);
                    if (userWs) {
                        userWs.send(JSON.stringify({ type: 'gameEnded' }));
                    }
                }
            }
            return;
        }

        currRound += 1;
        const difficulty = currRound <= 2 ? 'easy' : currRound <= 4 ? 'medium' : 'hard';
        const word = WordService.getRandomWord(difficulty);
        const usersInRoom = rooms.get(roomId);
        const leaderboard = await this.getLeaderboard(roomId);
        if (!usersInRoom || usersInRoom.size === 0) {
            this.ws.send(JSON.stringify({ type: 'error', message: 'No users in room' }));
            return;
        }

        const usersArray = Array.from(usersInRoom);
        const randomIndex = Math.floor(Math.random() * usersArray.length);
        const drawerId = usersArray[randomIndex];

        await RedisService.updateRoom(roomId, {
            currentRound: currRound.toString(),
            currWord: word,
            currDrawer: drawerId!,
            drawerIndex: randomIndex.toString(),
        });

        const drawerWs = users.get(drawerId!);
        if (drawerWs) {
            drawerWs.send(JSON.stringify({ type: 'youAreDrawer', word, leaderboard }));
        }

        for (const userId of usersInRoom) {
            if (userId !== drawerId) {
                const userWs = users.get(userId);
                if (userWs) {
                    userWs.send(JSON.stringify({ type: 'newRoundStarted', drawerId, leaderboard }));
                }
            }
        }
    };

    public async broadcastDrawData(roomId: string, drawData: any) {
        const usersInRoom = rooms.get(roomId);
        if (usersInRoom) {
            for (const userId of usersInRoom) {
                const userWs = users.get(userId);
                if (userWs && userId !== this.userId) {
                    userWs.send(JSON.stringify({ type: 'drawData', x: drawData.x, y: drawData.y, color: drawData.color, size: drawData.size }));
                }
            }
        }
    };

};