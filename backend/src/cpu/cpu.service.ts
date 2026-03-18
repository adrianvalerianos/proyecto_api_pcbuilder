import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cpu } from './cpu.entity';
import { CreateCpuDto } from './dto/create-cpu.dto';

@Injectable()
export class CpuService {
  constructor(
    @InjectRepository(Cpu)
    private cpuRepository: Repository<Cpu>,
  ) {}

  // GET /cpu → todos los CPUs
  findAll() {
    return this.cpuRepository.find();
  }

  // GET /cpu/:id → un CPU
  findOne(id: number) {
    return this.cpuRepository.findOneBy({ id });
  }

  // POST /cpu → crear CPU
  create(dto: CreateCpuDto) {
    const cpu = this.cpuRepository.create(dto);
    return this.cpuRepository.save(cpu);
  }

  // PATCH /cpu/:id → actualizar
  async update(id: number, dto: Partial<CreateCpuDto>) {
    await this.cpuRepository.update(id, dto);
    return this.findOne(id);
  }

  // DELETE /cpu/:id → eliminar
  remove(id: number) {
    return this.cpuRepository.delete(id);
  }
}