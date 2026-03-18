import { Controller, Get } from '@nestjs/common';

@Controller('gpu')
export class GpuController {

  @Get()
  getAllGpu() {
    return [
      { marca: "NVIDIA",
  modelo: "RTX 4090",
  memoriaEspecs: "24 GB GDDR6X / 16384 CUDA",
  interfaz: "PCIe 4.0 x16",
  tdpW: 450,
  precioUsd: 1599.99,
  cantidadStock: 8 },
      { nombre: "RX 7800 XT", marca: "AMD" }
    ];
  }

}