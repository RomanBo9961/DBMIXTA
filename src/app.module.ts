import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config'; // 1. Importamos esto
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { User } from './user.entity';
import { Producto } from './producto.entity'; 
import { Reporte } from './reporte.entity';   

@Module({
  imports: [
    // Carga del módulo de configuración
    ConfigModule.forRoot({
      envFilePath: `.env.${process.env.NODE_ENV || 'development'}`,
      isGlobal: true,
    }),

    // --- CONEXIÓN A MYSQL (Dinámica) ---
    TypeOrmModule.forRootAsync({
      name: 'mysql_conn',
      inject: [ConfigService], // Inyectamos el servicio
      useFactory: (config: ConfigService) => ({
        type: 'mysql',
        host: config.get<string>('MYSQL_HOST'), 
        port: config.get<number>('MYSQL_PORT') || 3306,
        username: config.get<string>('MYSQL_USER'),
        password: config.get<string>('MYSQL_PASSWORD'),
        database: config.get<string>('MYSQL_DATABASE'),
        entities: [User, Producto],             
        synchronize:true, 
        /*config.get<string>('NODE_ENV') === 'development', // Solo true en dev*/
        logging: true,
      }),
    }),

    // --- CONEXIÓN A POSTGRES (Dinámica) ---
    TypeOrmModule.forRootAsync({
      name: 'postgres_conn',
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('POSTGRES_HOST'),
        port: config.get<number>('POSTGRES_PORT') || 5432,
        username: config.get<string>('POSTGRES_USER'),
        password: config.get<string>('POSTGRES_PASSWORD'),
        database: config.get<string>('POSTGRES_DB'),
        entities: [Reporte],             
        synchronize:true, 
        /*config.get<string>('NODE_ENV') === 'development',*/
        logging: true,
      }),
    }),

    TypeOrmModule.forFeature([Producto], 'mysql_conn'),
    TypeOrmModule.forFeature([Reporte], 'postgres_conn'),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
