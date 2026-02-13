import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger'; // 1. Importa Swagger

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 2. Configura Swagger
  const config = new DocumentBuilder()
    .setTitle('Mi API de Pruebas')
    .setDescription('Documentación de mis endpoints en Staging/Dev')
    .setVersion('1.0')
    .addTag('productos') // Opcional: organiza tus rutas
    .build();

  const document = SwaggerModule.createDocument(app, config);
  
  // 3. Define la URL (en este caso será /swagger)
  SwaggerModule.setup('swagger', app, document);

  await app.listen(process.env.PORT ?? 3000);
  console.log(`Aplicación corriendo en: ${await app.getUrl()}`);
  console.log(`Swagger disponible en: ${await app.getUrl()}/swagger`);
}
bootstrap();
