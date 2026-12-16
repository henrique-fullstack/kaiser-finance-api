/**
 * @file database.module.ts
 * @description NestJS database module providing and exporting PrismaService.
 */
import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class DatabaseModule {}
