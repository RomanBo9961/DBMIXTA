import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { User } from './user.entity';
import { Producto } from './producto.entity'; 
import { Reporte } from './reporte.entity';   

@Module({
  imports: [
    // --- CONEXIÓN A MYSQL ---
    TypeOrmModule.forRoot({
      name: 'mysql_conn',      // Id único
      type: 'mysql',
      host: 'db_mysql',         // servicio en docker-compose
      port: 3306,
      username: 'root',
      password: 'root_pass',    // El que esta en .yaml
      database: 'app_mysql',
      entities: [User, Producto],             
      synchronize: true, 
      logging: true,       
    }),

    // --- CONEXIÓN A POSTGRES ---
    TypeOrmModule.forRoot({
      name: 'postgres_conn',   // Id único
      type: 'postgres',
      host: 'db_postgres',      // servicio en docker-compose
      port: 5432,
      username: 'user_pg',
      password: 'pass_pg',      // En el .yaml
      database: 'app_postgres',
      entities: [Reporte],             
      synchronize: true,
      logging: true,
    }),

    TypeOrmModule.forFeature([Producto], 'mysql_conn'),
    TypeOrmModule.forFeature([Reporte], 'postgres_conn'),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
