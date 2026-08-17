/*
  Warnings:

  - The values [closed] on the enum `ServiceOrder_status` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterTable
ALTER TABLE `ServiceOrder` ADD COLUMN `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    MODIFY `status` ENUM('open', 'inProgress', 'done') NOT NULL;
