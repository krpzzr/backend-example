// src/modules/users/entities/user.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  full_name!: string;

  @Column({ unique: true })
  email!: string;

  @Column({
    type: 'enum',
    enum: ['google', 'yandex'],
  })
  oauth_provider!: 'google' | 'yandex';

  @Column({ default: 5 })
  applications_left!: number;

  @Column()
  oauth_sub!: string;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;
}
