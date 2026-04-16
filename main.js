const gameService = require('./services/gService');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  try {
    console.log("Connecting to database...");
    
    // 1. יצירת נתוני דמי
    const user = await prisma.user.create({
      data: { email: `dev_${Math.floor(Math.random() * 1000)}@test.com`, name: "Tester" }
    });

    const game = await prisma.game.create({
      data: { title: "Championship 2026", status: "Waiting" }
    });

    console.log("Dummy data created.");

    // 2. קריאה לפונקציה מהאפיון
    await gameService.joinGame(user.id, game.id);
    
    // 3. הדפסת הודעת הצלחה בדיוק לפי הדרישה
    console.log("Success: User joined game");

  } catch (error) {
    console.error("Operation failed:", error.message);
  } finally {
    await prisma.$disconnect();
  }
}

main();