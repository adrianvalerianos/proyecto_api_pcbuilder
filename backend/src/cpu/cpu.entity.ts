import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('cpus')
export class Cpu {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  marca: string;              // Intel, AMD

  @Column()
  modelo: string;             // Core i9-14900K

  @Column()
  nucleosVelocidad: string;   // "24 núcleos / 5.8 GHz"

  @Column()
  socket: string;             // LGA1700, AM5

  @Column({ type: 'int' })
  tdpW: number;               // 253, 170...

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  precioUsd: number;

  @Column({ default: 0 })
  cantidadStock: number;

  @Column({ type: 'date', default: () => 'CURRENT_DATE' })
  fechaRegistro: Date;
}