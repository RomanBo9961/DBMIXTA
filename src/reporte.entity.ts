import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity()
export class Reporte {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  titulo: string;

  @CreateDateColumn()
  fechaCreacion: Date;
}
