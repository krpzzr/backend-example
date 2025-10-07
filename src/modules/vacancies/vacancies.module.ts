//vacancies.module.ts
import { forwardRef, Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VacanciesController } from './vacancies.controller';
import { VacanciesService } from './vacancies.service';
import { Vacancy } from './entities/vacancy.entity';
import { User } from '../users/entities/user.entity';
import { TariffsModule } from 'src/modules/tariffs/tariffs.module';
import { UserTariff } from 'src/modules/tariffs/entities/user-tariff.entity';
import { ApplicationsModule } from 'src/modules/applications/applications.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Vacancy, User, UserTariff]),
    JwtModule,
    TariffsModule,
    forwardRef(() => ApplicationsModule),
  ],
  controllers: [VacanciesController],
  providers: [VacanciesService],
  exports: [TypeOrmModule, VacanciesService],
})
export class VacanciesModule {}
