import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToOne, JoinColumn } from 'typeorm';
import { TariffPlan } from './tariff-plan.entity';
import { User } from 'src/modules/users/entities/user.entity';

@Entity('user_tariffs')
export class UserTariff {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => TariffPlan, tariffPlan => tariffPlan.user_tariffs)
  @JoinColumn({ name: 'tariff_plan_id' })
  tariff_plan: TariffPlan;

  @Column({ type: 'date' })
  start_date: Date;

  @Column({ type: 'date' })
  end_date: Date;

  @Column({ default: true })
  is_active: boolean;

  @Column({ type: 'int', default: 0 })
  applications_left: number;
}
