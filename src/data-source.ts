import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "./modules/users/entities/user.entity";
import { Product } from "./modules/products/entities/product.entity";
import { TransactionHistory } from "./modules/transactions/entities/transaction.entity";
import * as dotenv from "dotenv";
dotenv.config();

console.log("---", process.env.DATABASE_HOST);

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DATABASE_HOST || "localhost",
  port: +(process.env.DATABASE_PORT || 5432),
  username: process.env.DATABASE_USER || "nest",
  password: process.env.DATABASE_PASSWORD || "nest",
  database: process.env.DATABASE_NAME || "nestdb",
  entities: [User, Product, TransactionHistory],
  migrations: [__dirname + "/migrations/*{.ts,.js}"],
  synchronize: false,
  logging: false,
});

// export for TypeORM CLI compatibility
if (require.main === module) {
  AppDataSource.initialize()
    .then(() => {
      console.log("Data Source has been initialized.");
    })
    .catch((err) => {
      console.log("---crahsed");
      console.log("Error during Data Source initialization", err);
      process.exit(1);
    });
}
// export default AppDataSource;
