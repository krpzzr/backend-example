import { Controller, Get } from '@nestjs/common';
import { TariffsService } from './tariffs.service';

@Controller('tariffs')
export class TariffsController {
  constructor(private readonly tariffsService: TariffsService) {}

  @Get('plans')
  async getPlans() {
    return this.tariffsService.getAllTariffPlans();
  }
}
