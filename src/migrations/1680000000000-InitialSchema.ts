import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1680000000000 implements MigrationInterface {
    name = 'InitialSchema1680000000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "users" (
  "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
  "name" character varying(150) NOT NULL,
  "email" character varying(255) NOT NULL,
  "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  CONSTRAINT "UQ_users_email" UNIQUE ("email"),
  CONSTRAINT "PK_users_id" PRIMARY KEY ("id")
)`);

        await queryRunner.query(`CREATE TABLE "products" (
  "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
  "name" character varying(200) NOT NULL,
  "description" text,
  "quantity" integer NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  "version" integer,
  CONSTRAINT "PK_products_id" PRIMARY KEY ("id")
)`);

        await queryRunner.query(`CREATE TABLE "transaction_history" (
  "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
  "productId" uuid NOT NULL,
  "userId" uuid,
  "change" integer NOT NULL,
  "previousQuantity" integer NOT NULL,
  "newQuantity" integer NOT NULL,
  "reason" character varying(255),
  "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  CONSTRAINT "PK_tx_id" PRIMARY KEY ("id")
)`);

        await queryRunner.query(`ALTER TABLE "transaction_history" ADD CONSTRAINT "FK_tx_product" FOREIGN KEY ("productId") REFERENCES "products"("id") ON DELETE CASCADE`);
        await queryRunner.query(`ALTER TABLE "transaction_history" ADD CONSTRAINT "FK_tx_user" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION`);
        // extension for uuid_generate_v4 if not exists
        await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "transaction_history" DROP CONSTRAINT "FK_tx_user"`);
        await queryRunner.query(`ALTER TABLE "transaction_history" DROP CONSTRAINT "FK_tx_product"`);
        await queryRunner.query(`DROP TABLE "transaction_history"`);
        await queryRunner.query(`DROP TABLE "products"`);
        await queryRunner.query(`DROP TABLE "users"`);
    }

}
