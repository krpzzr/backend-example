import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TariffPlan } from './entities/tariff-plan.entity';
import { UserTariff } from './entities/user-tariff.entity';

@Injectable()
export class TariffsService {
  constructor(
    @InjectRepository(TariffPlan)
    private readonly tariffPlanRepo: Repository<TariffPlan>,

    @InjectRepository(UserTariff)
    private readonly userTariffRepo: Repository<UserTariff>,
  ) {}

  async getAllTariffPlans() {
    return this.tariffPlanRepo.find();
  }
}
