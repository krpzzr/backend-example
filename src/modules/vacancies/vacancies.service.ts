// src/vacancies/vacancies.service.ts
import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { v4 as uuidv4 } from 'uuid';
import { Repository } from 'typeorm';

import { Vacancy } from './entities/vacancy.entity';
import { CreateVacancyDto } from './dto/create-vacancy.dto';
import { User } from '../users/entities/user.entity';
import { TariffGuardService } from 'src/modules/tariffs/tariff-guard.service';

@Injectable()
export class VacanciesService {
  constructor(
    @InjectRepository(Vacancy)
    private vacanciesRepository: Repository<Vacancy>,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private readonly tariffGuard: TariffGuardService,
  ) {}

  async updateVacancyStatus(id: number, userId: number) {
    const vacancy = await this.vacanciesRepository.findOne({
      where: { id },
      relations: ['recruiter'],
    });

    if (!vacancy) {
      throw new NotFoundException('Vacancy not found or you do not have access to this vacancy');
    }

    if (vacancy.recruiter.id !== userId) {
      throw new ForbiddenException('Vacancy not found or you do not have access to this vacancy');
    }

    vacancy.is_active = false;
    return this.vacanciesRepository.save(vacancy);
  }

  async findAllByUser(userId: number): Promise<Vacancy[]> {
    return this.vacanciesRepository.find({ where: { recruiter: { id: userId } } });
  }

  async findOneByIdAndUser(vacancyId: number, userId: number): Promise<Vacancy> {
    const vacancy = await this.vacanciesRepository.findOne({
      where: { id: vacancyId },
      relations: ['recruiter'],
    });

    if (!vacancy) {
      throw new NotFoundException('Vacancy not found or you do not have access to this vacancy');
    }

    if (vacancy.recruiter.id !== userId) {
      throw new ForbiddenException('Vacancy not found or you do not have access to this vacancy');
    }

    return vacancy;
  }

  async checkVacancyStatusBySlug(applySlug: string): Promise<{ title: string; description: string }> {
    const vacancy = await this.vacanciesRepository.findOne({
      where: { apply_slug: applySlug },
      relations: ['recruiter'],
    });

    if (!vacancy || !vacancy.is_active) {
      throw new NotFoundException('Vacancy not found or you do not have access to this vacancy');
    }

    await this.tariffGuard.assertHasApplicationsLeft(vacancy.recruiter.id);

    return { title: vacancy.title, description: vacancy.description };
  }

  async create(createVacancyDto: CreateVacancyDto, recruiterId: number): Promise<Vacancy> {
    const { ...vacancyData } = createVacancyDto;

    const recruiter = await this.usersRepository.findOne({
      where: { id: recruiterId },
    });

    if (!recruiter) {
      throw new NotFoundException(`User with id ${recruiterId} not found`);
    }
    const applySlug = uuidv4();

    const vacancy = this.vacanciesRepository.create({
      ...vacancyData,
      recruiter,
      apply_slug: applySlug,
    });

    return this.vacanciesRepository.save(vacancy);
  }
}
