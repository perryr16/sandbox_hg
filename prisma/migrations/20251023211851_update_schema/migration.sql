/*
  Warnings:

  - You are about to drop the column `api_id` on the `Team` table. All the data in the column will be lost.
  - Added the required column `apiId` to the `Team` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Team" DROP COLUMN "api_id",
ADD COLUMN     "apiId" TEXT NOT NULL;
