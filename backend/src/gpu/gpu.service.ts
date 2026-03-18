import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Gpu } from './gpu.entity';
import { CreateGpuDto } from './dto/create-gpu.dto';

@Injectable()
export class GpuService {
  constructor(
    @InjectRepository(Gpu)
    private gpuRepository: Repository<Gpu>,
  ) {}

  // GET /cpu → todos los CPUs
  findAll() {
    return this.gpuRepository.find();
  }

  // GET /cpu/:id → un CPU
  findOne(id: number) {
    return this.gpuRepository.findOneBy({ id });
  }

  // POST /gpu → crear GPU
  create(dto: CreateGpuDto) {
    const gpu = this.gpuRepository.create(dto);
    return this.gpuRepository.save(gpu);
  }

  // PATCH /gpu/:id → actualizar
  async update(id: number, dto: Partial<CreateGpuDto>) {
    await this.gpuRepository.update(id, dto);
    return this.findOne(id);
  }

  // DELETE /gpu/:id → eliminar
  remove(id: number) {
    return this.gpuRepository.delete(id);
  }
}