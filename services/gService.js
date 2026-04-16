const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

class GameService {
  async joinGame(userId, gameId) {
    // 1. בדיקה אם המשחק קיים ובסטטוס Waiting
    const game = await prisma.game.findUnique({
      where: { id: gameId }
    });

    if (!game) throw new Error("Game not found");
    if (game.status !== 'Waiting') {
      throw new Error("Cannot join: Game has already started or finished");
    }

    // 2. בדיקה אם המשתמש כבר רשום
    const existingParticipant = await prisma.gameParticipant.findUnique({
      where: {
        userId_gameId: { userId, gameId }
      }
    });

    if (existingParticipant) {
      throw new Error("User is already registered for this game");
    }

    // 3. רישום המשתמש
    return await prisma.gameParticipant.create({
      data: {
        userId: userId,
        gameId: gameId,
        role: 'Player'
      }
    });
  }
  
  // פונקציות העזר שלך (createUser, וכו') יכולות להישאר כאן
}

module.exports = new GameService();