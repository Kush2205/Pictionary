import { prisma } from "@repo/database/client";
import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
app.use(express.json());

app.post("/api/createuser", async (req, res) => {
    const { username, password, email } = req.body;
    console.log(req.body);
    if (!username || !password || !email) {
        res.status(400).json({ error: "Missing required fields" });
    }
    try {
        const existingUser = await prisma.user.findUnique({
            where: { email , username , password },
        })
        if (existingUser) {
            res.status(200).json({ user: existingUser });
        }
        const user = await prisma.user.create({
            data: {
                username,
                password,
                email
            }       
        })
        if(!user){
          res.status(400).json({ error: "User not created" });
        }
        res.status(201).json({ user });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to create user" });
    }

});

app.post("/api/createRoom", async (req, res) => {
    const { roomId } = req.body;
    try {
        const room = await prisma.room.create({
            data: {
                name: `Room ${roomId}`,
                code: roomId
            }
        });
        if (!room) {
            return res.status(400).json({ error: "Room not created" });
        }
        return res.status(201).json({ room });

    } catch (error) {
        return res.status(500).json({ error: "Failed to create room" });
    }
});


app.listen(port, () => {
    console.log(`HTTP backend is running at http://localhost:${port}`);
});

