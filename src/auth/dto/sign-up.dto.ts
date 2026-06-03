import {
  IsString,
  IsEmail,
  MinLength,
  MaxLength,
  IsUrl,
  IsOptional,
  IsNotEmpty,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({
    example: 'exampleuser',
    description: 'Уникальное имя пользователя',
    minLength: 1,
    maxLength: 64,
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(1)
  @MaxLength(64)
  username: string;

  @ApiProperty({
    example: 'Немного о себе',
    description: 'Информация о пользователе',
    required: false,
    minLength: 0,
    maxLength: 200,
  })
  @IsString()
  @IsOptional()
  @MaxLength(200)
  about?: string;

  @ApiProperty({
    example: 'https://i.pravatar.cc/150?img=3',
    description: 'Ссылка на аватар пользователя',
    required: false,
  })
  @IsUrl()
  @IsOptional()
  avatar?: string;

  @ApiProperty({
    example: 'user@yandex.ru',
    description: 'Электронная почта пользователя (уникальная)',
  })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({
    example: 'somestrongpassword',
    description: 'Пароль пользователя',
    minLength: 2,
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  password: string;
}
