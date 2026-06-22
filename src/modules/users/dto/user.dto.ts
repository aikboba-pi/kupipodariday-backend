import { ApiProperty } from '@nestjs/swagger';
import {
  IsNumber,
  IsString,
  Length,
  IsUrl,
  IsEmail,
  IsDateString,
  IsArray,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { WishDto } from '../../wishes/dto/wish.dto';
import { WishlistDto } from '../../wishlists/dto/wishlist.dto';

export class UserDto {
  @ApiProperty({ example: 5 })
  @IsNumber()
  id: number;

  @ApiProperty({ minLength: 1, maxLength: 64, example: 'user' })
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

  @ApiProperty({ type: [WishDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => WishDto)
  wishes: WishDto[];

  @ApiProperty({ type: [WishDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => WishDto)
  offers: WishDto[];

  @ApiProperty({ type: [WishlistDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => WishlistDto)
  wishlists: WishlistDto[];
}
