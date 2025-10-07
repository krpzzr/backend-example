// src/vacancies/dto/create-vacancy.dto.ts
import { IsString } from 'class-validator';

export class CreateVacancyDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsString()
  category: string;

  @IsString()
  grade: string;
}
