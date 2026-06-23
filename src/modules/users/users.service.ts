import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserPublicProfileResponseDto } from './dto/user-public-profile-response.dto';
import { plainToInstance } from 'class-transformer';
import { WishesService } from '../wishes/wishes.service';
import { UserProfileResponseDto } from './dto/user-profile-response.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  private mapToUserProfileResponseDto(user: User): UserProfileResponseDto {
    return {
      id: user.id,
      username: user.username,
      about: user.about,
      avatar: user.avatar,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  async findMany(query: string): Promise<UserProfileResponseDto[]> {
    const users = await this.userRepository.find({
      where: [
        { username: ILike(`%${query}%`) },
        { email: ILike(`%${query}%`) },
      ],
      order: {
        id: 'ASC',
      },
    });

    return users.map((user) => this.mapToUserProfileResponseDto(user));
  }

  findByUsername(username: string) {
    return this.userRepository.findOne({
      where: { username },
    });
  }

  async findPublicProfileByUsername(
    username: string,
  ): Promise<UserPublicProfileResponseDto> {
    const user = await this.userRepository.findOne({
      where: { username },
    });

    if (!user) {
      throw new NotFoundException('Пользователь не найден');
    }

    return plainToInstance(UserPublicProfileResponseDto, user, {
      excludeExtraneousValues: true,
    });
  }

  findByEmail(email: string) {
    return this.userRepository.findOne({
      where: { email },
    });
  }

  findById(id: number) {
    return this.userRepository.findOne({
      where: { id },
    });
  }

  create(data: CreateUserDto) {
    const user = this.userRepository.create(data);
    return this.userRepository.save(user);
  }

  async update(userId: number, dto: UpdateUserDto) {
    const user = await this.userRepository.findOne({ where: { id: userId } });

    if (!user) {
      return null;
    }

    this.userRepository.merge(user, dto);
    return this.userRepository.save(user);
  }
}
