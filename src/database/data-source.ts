import { DataSource } from 'typeorm';
import { config } from 'dotenv';
import { User } from 'src/modules/users/entities/user.entity';
import { Application } from 'src/modules/applications/entities/application.entity';
import { TariffPlan } from 'src/modules/tariffs/entities/tariff-plan.entity';
import { UserTariff } from 'src/modules/tariffs/entities/user-tariff.entity';
import { TasksAnalysis } from 'src/modules/tasks/entities/tasks-analysis.entity';
import { TasksPending } from 'src/modules/tasks/entities/tasks-pending.entity';
import { Vacancy } from 'src/modules/vacancies/entities/vacancy.entity';

config();

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: +process.env.DB_PORT,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: [User, Application, TariffPlan, UserTariff, TasksAnalysis, TasksPending, Vacancy],
  migrations: ['src/migrations/*.js'],
  synchronize: false,
});
