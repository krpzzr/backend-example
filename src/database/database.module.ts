import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { User } from '../modules/users/entities/user.entity';
import { Application } from 'src/modules/applications/entities/application.entity';
import { TariffPlan } from 'src/modules/tariffs/entities/tariff-plan.entity';
import { UserTariff } from 'src/modules/tariffs/entities/user-tariff.entity';
import { TasksAnalysis } from 'src/modules/tasks/entities/tasks-analysis.entity';
import { TasksPending } from 'src/modules/tasks/entities/tasks-pending.entity';
import { Vacancy } from 'src/modules/vacancies/entities/vacancy.entity';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (config: ConfigService) => {
        return {
          type: 'postgres',
          host: config.get('DB_HOST'),
          port: +config.get('DB_PORT'),
          username: config.get('DB_USERNAME'),
          password: config.get('DB_PASSWORD'),
          database: config.get('DB_NAME'),
          entities: [User, Application, TariffPlan, UserTariff, TasksAnalysis, TasksPending, Vacancy],
          synchronize: false,
          migrations: ['src/migrations/*.ts'],
          logging: ['error'],
          autoLoadEntities: false,
        };
      },
      inject: [ConfigService],
    }),
  ],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}
