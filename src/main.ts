import { ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./module/app.module";
import { AppDataSource } from "./data-source";

async function bootstrap() {
  const { SwaggerModule, DocumentBuilder } = await import("@nestjs/swagger");
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    })
  );
  const port = parseInt(process.env.PORT || "3000", 10);

  const config = new DocumentBuilder()
    .setTitle("Products & Transactions API")
    .setDescription("API for managing users, products and transaction history")
    .setVersion("1.0")
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("docs", app, document);

  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }

  await app.listen(port);
  console.log(`Server listening on ${port}`);
}
bootstrap();
