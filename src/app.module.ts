/**
 * @file app.module.ts
 * @description Root application module registering global validated ConfigModule and feature modules.
 */
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { validateEnv } from './config/env.validation';
import { UsersModule } from './modules/users/users.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';
import { CategoriesModule } from './modules/categories/categories.module';
import { AccountsModule } from './modules/accounts/accounts.module';
import { AuthModule } from './modules/auth/auth.module';
import { TransactionsModule } from './modules/transactions/transactions.module';
import { TransactionsController } from './modules/transactions/transactions.controller';
import { TransactionsService } from './modules/transactions/transactions.service';
import { DatabaseModule } from './database/database.module';
import { UsersService } from './modules/users/users.service';
import { UsersController } from './modules/users/users.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
      validate: validateEnv,
    }),
    UsersModule,
    DatabaseModule,
    TransactionsModule,
    AuthModule,
    AccountsModule,
    CategoriesModule,
    AnalyticsModule,
  ],
  controllers: [UsersController, TransactionsController],
  providers: [UsersService, TransactionsService],
})
export class AppModule {}
