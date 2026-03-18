import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GpuController } from './gpu.controller';
import { GpuService } from './gpu.service';
import { Gpu } from './gpu.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Gpu])],
  controllers: [GpuController],
  providers: [GpuService],
})
export class GpuModule {}