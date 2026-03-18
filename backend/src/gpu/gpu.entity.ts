import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('gpus')
export class Gpu {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  marca: string;           // NVIDIA, AMD

  @Column()
  modelo: string;          // RTX 4090

  @Column()
  memoriaEspecs: string;   // "24 GB GDDR6X / 16384 CUDA"

  @Column()
  interfaz: string;        // PCIe 4.0 x16

  @Column({ type: 'int' })
  tdpW: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  precioUsd: number;

  @Column({ default: 0 })
  cantidadStock: number;

  @Column({ type: 'date', default: () => 'CURRENT_DATE' })
  fechaRegistro: Date;
}
