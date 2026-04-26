/*
  Warnings:

  - You are about to drop the column `ceoBio` on the `CompanyProfile` table. All the data in the column will be lost.
  - You are about to drop the column `ceoName` on the `CompanyProfile` table. All the data in the column will be lost.
  - You are about to drop the column `ceoPhoto` on the `CompanyProfile` table. All the data in the column will be lost.
  - You are about to drop the column `ceoTitle` on the `CompanyProfile` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_CompanyProfile" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_CompanyProfile" ("createdAt", "id", "updatedAt") SELECT "createdAt", "id", "updatedAt" FROM "CompanyProfile";
DROP TABLE "CompanyProfile";
ALTER TABLE "new_CompanyProfile" RENAME TO "CompanyProfile";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
