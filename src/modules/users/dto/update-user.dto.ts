import { IsOptional, IsString, IsEnum } from 'class-validator';

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  fullName?: string;

  @IsOptional()
  @IsString()
  email?: string;

  @IsOptional()
  @IsEnum(['google', 'yandex'])
  oauthProvider?: 'google' | 'yandex';

  @IsOptional()
  @IsString()
  oauthSub?: string;
}
