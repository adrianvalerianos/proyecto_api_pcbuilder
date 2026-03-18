import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CpuController } from './cpu.controller';
import { CpuService } from './cpu.service';
import { Cpu } from './cpu.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Cpu])],
  controllers: [CpuController],
  providers: [CpuService],
})
export class CpuModule {}