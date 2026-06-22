import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsOptional,
  Length,
  IsEmail,
  IsUrl,
  MinLength,
} from 'class-validator';

export class UpdateUserDto {
  @ApiProperty({
    example: 'exampleuser',
    minLength: 1,
    maxLength: 64,
    required: false,
    description: 'Имя пользователя',
  })
  @IsOptional()
  @IsString()
  @Length(1, 64)
  username?: string;

  @ApiProperty({
    example: 'Информация о себе',
    minLength: 0,
    maxLength: 200,
    required: false,
    description: 'Краткая информация о пользователе',
  })
  @IsOptional()
  @IsString()
  @Length(0, 200)
  about?: string;

  @ApiProperty({
    example: 'https://i.pravatar.cc/150?img=3',
    required: false,
    description: 'Ссылка на аватар пользователя',
  })
  @IsOptional()
  @IsUrl()
  avatar?: string;

  @ApiProperty({
    example: 'user@yandex.ru',
    required: false,
    description: 'Электронная почта пользователя',
  })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({
    example: 'somestrongpassword',
    minLength: 2,
    required: false,
    description: 'Новый пароль пользователя',
  })
  @IsOptional()
  @IsString()
  @MinLength(2)
  password?: string;
}
