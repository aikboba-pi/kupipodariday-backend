import { ApiProperty } from '@nestjs/swagger';
import {
  IsNumber,
  IsString,
  Length,
  IsEmail,
  IsUrl,
  IsDateString,
} from 'class-validator';

export class SignupUserResponseDto {
  @ApiProperty({ example: 5 })
  @IsNumber()
  id: number;

  @ApiProperty({
    minLength: 1,
    maxLength: 64,
    example: 'user',
  })
  @IsString()
  @Length(1, 64)
  username: string;

  @ApiProperty({
    minLength: 1,
    maxLength: 200,
    example: 'Пока ничего не рассказал о себе',
  })
  @IsString()
  @Length(1, 200)
  about: string;

  @ApiProperty({ example: 'https://i.pravatar.cc/300' })
  @IsString()
  @IsUrl()
  avatar: string;

  @ApiProperty({ example: 'user@yandex.ru' })
  @IsEmail()
  email: string;

  @ApiProperty({ format: 'date-time' })
  @IsDateString()
  createdAt: string;

  @ApiProperty({ format: 'date-time' })
  @IsDateString()
  updatedAt: string;
}
