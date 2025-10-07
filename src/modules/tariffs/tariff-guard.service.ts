import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, EntityManager } from 'typeorm';
import { User } from 'src/modules/users/entities/user.entity';

@Injectable()
export class TariffGuardService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async assertHasApplicationsLeft(userId: number, manager?: EntityManager): Promise<void> {
    const userRepo = manager ? manager.getRepository(User) : this.userRepo;
    const user = await userRepo.findOne({ where: { id: userId } });

    if (!user) {
      throw new InternalServerErrorException('Пользователь не найден');
    }

    if (user.applications_left < 1) {
      throw new InternalServerErrorException('У пользователя закончились отклики');
    }
  }

  async checkAndDecrementApplicationsLeft(userId: number, manager?: EntityManager): Promise<void> {
    const userRepo = manager ? manager.getRepository(User) : this.userRepo;
    const user = await userRepo.findOne({ where: { id: userId } });

    if (!user) {
      throw new InternalServerErrorException('Пользователь не найден');
    }

    if (user.applications_left < 1) {
      throw new InternalServerErrorException('У пользователя закончились отклики');
    }

    user.applications_left = Math.max(0, user.applications_left - 1);
    await userRepo.save(user);
  }
}
