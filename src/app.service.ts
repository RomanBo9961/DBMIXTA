import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producto } from './producto.entity';
import { Reporte } from './reporte.entity';

@Injectable()
export class AppService {
  constructor(
    @InjectRepository(Producto, 'mysql_conn')
    private mysqlRepo: Repository<Producto>,

    @InjectRepository(Reporte, 'postgres_conn')
    private pgRepo: Repository<Reporte>,
  ) {}

  
  async testDoble() {
    const prod = await this.mysqlRepo.save({ nombre: 'Hamburguesa Salaburguer' });
    const repo = await this.pgRepo.save({ titulo: 'Venta realizada' });
    
    return {
      mensaje: '¡Guardado en ambas DBs!',
      mysql: prod,
      postgres: repo
    };
  }

  getHello(): string {
    return 'Hello World!';
  }
}
