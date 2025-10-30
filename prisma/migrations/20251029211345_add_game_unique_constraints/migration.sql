/*
  Warnings:

  - A unique constraint covering the columns `[week,homeId,awayId]` on the table `Game` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Game_week_homeId_awayId_key" ON "Game"("week", "homeId", "awayId");
