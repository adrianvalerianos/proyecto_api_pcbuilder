import { Controller, Get, Post, Patch, Delete, Param, Body } from '@nestjs/common';
import { CpuService } from './cpu.service';
import { CreateCpuDto } from './dto/create-cpu.dto';

@Controller('cpu')
export class CpuController {
  constructor(private readonly cpuService: CpuService) {}

  @Get()
  findAll() { return this.cpuService.findAll(); }

  @Get(':id')
  findOne(@Param('id') id: string) { return this.cpuService.findOne(+id); }

  @Post()
  create(@Body() dto: CreateCpuDto) { return this.cpuService.create(dto); }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: Partial<CreateCpuDto>) {
    return this.cpuService.update(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) { return this.cpuService.remove(+id); }
}