import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsDate,
  IsNotEmpty,
  IsNumber,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';

import { UserPublicProfileDto } from '../../users/dto/user-public-profile.dto';
import { WishPartialDto } from './wish-partial.dto';

export class WishlistDto {
  @ApiProperty({ example: 1 })
  @IsNumber()
  id: number;

  @ApiProperty({ type: String, format: 'date-time' })
  @IsDate()
  createdAt: Date;

  @ApiProperty({ type: String, format: 'date-time' })
  @IsDate()
  updatedAt: Date;

  @ApiProperty({ example: 'Мой список желаний' })
  @IsString()
  @MaxLength(250)
  name: string;

  @ApiProperty({ example: 'https://example.com/image.png' })
  @IsString()
  @IsNotEmpty()
  image: string;

  @ApiProperty({ type: () => UserPublicProfileDto })
  @ValidateNested()
  @Type(() => UserPublicProfileDto)
  owner: UserPublicProfileDto;

  @ApiProperty({ type: () => [WishPartialDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => WishPartialDto)
  items: WishPartialDto[];

  constructor(partial: Partial<WishlistDto>) {
    Object.assign(this, partial);
  }
}
