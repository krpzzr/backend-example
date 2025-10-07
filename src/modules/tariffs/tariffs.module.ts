//tariffs.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TariffPlan } from './entities/tariff-plan.entity';
import { UserTariff } from './entities/user-tariff.entity';
import { TariffsService } from './tariffs.service';
import { TariffsController } from './tariffs.controller';
import { TariffGuardService } from './tariff-guard.service';
import { User } from 'src/modules/users/entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TariffPlan, UserTariff, User])],
  providers: [TariffsService, TariffGuardService],
  controllers: [TariffsController],
  exports: [TariffsService, TypeOrmModule, TariffGuardService],
})
export class TariffsModule {}
