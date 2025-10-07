import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    const user = this.usersRepository.create(createUserDto);
    return this.usersRepository.save(user);
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { email } });
  }

  async findById(id: string): Promise<User> {
    const user = await this.usersRepository.findOne({ where: { id: +id } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async findByOAuthId(provider: 'google' | 'yandex', oauthSub: string): Promise<User | null> {
    return this.usersRepository.findOne({
      where: {
        oauth_provider: provider,
        oauth_sub: oauthSub,
      },
    });
  }

  async updateOAuthInfo(
    userId: number,
    oauthInfo: { oauth_provider: 'google' | 'yandex'; oauth_sub: string },
  ): Promise<User> {
    await this.usersRepository.update(userId, oauthInfo);
    return this.findById(userId.toString());
  }

  async update(id: number, updateUserDto: UpdateUserDto): Promise<User> {
    await this.usersRepository.update(id, updateUserDto);
    return this.findById(id.toString());
  }

  async remove(id: number): Promise<void> {
    await this.usersRepository.delete(id);
  }

  async findAll(): Promise<User[]> {
    return this.usersRepository.find();
  }
}
