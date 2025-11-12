import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UsersModule } from "../modules/users/users.module";
import { ProductsModule } from "../modules/products/products.module";
import { TransactionsModule } from "../modules/transactions/transactions.module";
import { AppDataSource } from "../data-source";
// import { HealthController } from "src/modules/health/health.controller";
import { HealthModule } from "../modules/health/health.module";

@Module({
  imports: [
    TypeOrmModule.forRoot({
      ...AppDataSource.options,
    }),
    UsersModule,
    ProductsModule,
    TransactionsModule,
    HealthModule,
  ],
  // controllers: [HealthController],
})
export class AppModule {}
