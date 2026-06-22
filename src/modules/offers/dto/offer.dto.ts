import { ApiProperty } from '@nestjs/swagger';
import {
  IsNumber,
  IsBoolean,
  IsDateString,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
// Импортируем связанные DTO (замените пути на актуальные)
import { UserDto } from '../../users/dto/user.dto';
import { WishDto } from '../../wishes/dto/wish.dto';

export class OfferDto {
  @ApiProperty({ example: 1 })
  @IsNumber()
  id: number;

  @ApiProperty({ example: '2023-01-01T12:00:00.000Z' })
  @IsDateString()
  createdAt: string;

  @ApiProperty({ example: '2023-01-01T13:00:00.000Z' })
  @IsDateString()
  updatedAt: string;

  @ApiProperty({ type: () => WishDto })
  @ValidateNested()
  @Type(() => WishDto)
  item: WishDto;

  @ApiProperty({ example: 100 })
  @IsNumber()
  amount: number;

  @ApiProperty({ example: false })
  @IsBoolean()
  hidden: boolean;

  @ApiProperty({ type: () => UserDto })
  @ValidateNested()
  @Type(() => UserDto)
  user: UserDto;
}
