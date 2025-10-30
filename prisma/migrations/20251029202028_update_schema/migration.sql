/*
  Warnings:

  - Added the required column `pct` to the `Record` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Record" ADD COLUMN     "pct" DOUBLE PRECISION NOT NULL;
