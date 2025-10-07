// src/vacancies/vacancies.controller.ts

import { Controller, Get, Post, Body, UseGuards, Req, Query, Patch } from '@nestjs/common';
import { Param, ParseIntPipe } from '@nestjs/common';
import { VacanciesService } from './vacancies.service';
import { CreateVacancyDto } from './dto/create-vacancy.dto';
import { Vacancy } from './entities/vacancy.entity';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ApplicationsService } from 'src/modules/applications/application.service';

@Controller('vacancies')
export class VacanciesController {
  constructor(
    private readonly vacanciesService: VacanciesService,
    private readonly applicationsService: ApplicationsService,
  ) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  async findAll(@Body() body, @Req() req): Promise<Vacancy[]> {
    return this.vacanciesService.findAllByUser(req.user.sub);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  async findOne(@Param('id', ParseIntPipe) id: number, @Req() req): Promise<Vacancy> {
    return this.vacanciesService.findOneByIdAndUser(id, req.user.sub);
  }

  @Post('new')
  @UseGuards(JwtAuthGuard)
  async create(@Body() createVacancyDto: CreateVacancyDto, @Req() req): Promise<Vacancy> {
    return this.vacanciesService.create(createVacancyDto, req.user.sub);
  }

  @Get(':id/applications')
  @UseGuards(JwtAuthGuard)
  async getApplicationsForVacancy(
    @Param('id', ParseIntPipe) id: number,
    @Query('sort') sort: 'final_score' | 'test_score' | 'resume_score' = 'final_score',
    @Query('page', ParseIntPipe) page = 1,
    @Query('status') status: 'ANALYSED' | 'HOLD' | 'REJECTED' = 'ANALYSED',
    @Req() req,
  ) {
    await this.vacanciesService.findOneByIdAndUser(id, req.user.sub);

    return this.applicationsService.getApplicationsByVacancyId(id, sort, page, status);
  }

  @Patch(':id/deactivate')
  @UseGuards(JwtAuthGuard)
  async updateStatus(@Param('id', ParseIntPipe) id: number, @Req() req) {
    return this.vacanciesService.updateVacancyStatus(id, req.user.sub);
  }

  @Get('check-active/:apply_slug')
  async checkVacancyActive(@Param('apply_slug') apply_slug: string) {
    return this.vacanciesService.checkVacancyStatusBySlug(apply_slug);
  }
}
