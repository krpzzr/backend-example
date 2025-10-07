import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { UserTariff } from './user-tariff.entity';

@Entity('tariff_plans')
export class TariffPlan {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column('numeric', { precision: 10, scale: 2 })
  price: number;

  @Column()
  max_applications: number;

  @Column()
  max_vacancies: number;

  @Column()
  duration_days: number;

  @Column({ nullable: true })
  description?: string;

  @OneToMany(() => UserTariff, userTariff => userTariff.tariff_plan)
  user_tariffs: UserTariff[];
}
