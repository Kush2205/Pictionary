import redis from "../config/redis";

export const createRoom = async (roomId: string , hostId: string , hostName: string) => {
    await redis.hset(`room:${roomId}`, {
        host : hostId,
        hostName : hostName,
        status : 'waiting',
        currentRound : '0',
        currentRoundDifficulity : 'easy',
        maxRounds : '5',
        currWord : '',
        currDrawer : '',
        drawerIndex : '0',
        
    });
    await redis.del(`room:${roomId}:drawOrder`);
    await redis.del(`room:${roomId}:guessedUsers`);
};

export const getRoom = async (roomId: string) => {
    const room = await redis.hgetall(`room:${roomId}`);
    return room;
};

export const addUserToRoom = async (roomId: string , userId: string , userName: string) => {
    await redis.rpush(`room:${roomId}:users`, userId , userName , '0');
};

export const updateRoom = async (roomId: string, updates: {[key: string]: string}) => {
    await redis.hset(`room:${roomId}`, updates);
};

export const updateUserStats = async (roomId: string, userId: string, points: number) => {
    const userIndex = await redis.lpos(`room:${roomId}:users`, userId);
    if (userIndex !== null) {
        const scoreIndex = userIndex + 2; // Score is stored 2 positions after userId
        const currentScoreStr = await redis.lindex(`room:${roomId}:users`, scoreIndex);
        const currentScore = currentScoreStr ? parseInt(currentScoreStr) : 0;
        const newScore = currentScore + points;
        await redis.lset(`room:${roomId}:users`, scoreIndex, newScore.toString());
    }
};

export const updateLeaderboard = async (roomId: string, userId: string, points: number) => {
    const currentScoreStr = await redis.hget(`room:${roomId}:leaderboard`, userId);
    const currentScore = currentScoreStr ? parseInt(currentScoreStr) : 0;
    const newScore = currentScore + points;
    await redis.hset(`room:${roomId}:leaderboard`, userId, newScore.toString());
};

export const createLeaderboard = async (roomId: string) => {
    await redis.del(`room:${roomId}:leaderboard`);
    const usersInRoom = await redis.lrange(`room:${roomId}:users`, 0, -1);
    for (let i = 0; i < usersInRoom.length; i += 3) {
        const userId = usersInRoom[i];
        await redis.hset(`room:${roomId}:leaderboard`, userId!, '0');
    }
    const leaderboard = await redis.hgetall(`room:${roomId}:leaderboard`);
    return leaderboard;
    
};

export const getLeaderboard = async (roomId: string) => {
    const leaderboard = await redis.hgetall(`room:${roomId}:leaderboard`);
    return leaderboard;
};

