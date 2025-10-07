import { IsString, IsEmail, IsEnum } from 'class-validator';

export class CreateUserDto {
  @IsString()
  full_name!: string;

  @IsEmail()
  email!: string;

  @IsEnum(['google', 'yandex'])
  oauth_provider!: 'google' | 'yandex';

  @IsString()
  oauth_sub!: string;
}
