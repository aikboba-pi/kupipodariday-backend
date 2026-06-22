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

import { UserPublicProfileResponseDto } from '../../users/dto/user-public-profile-response.dto';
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

  @ApiProperty({ type: () => UserPublicProfileResponseDto })
  @ValidateNested()
  @Type(() => UserPublicProfileResponseDto)
  owner: UserPublicProfileResponseDto;

  @ApiProperty({ type: () => [WishPartialDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => WishPartialDto)
  items: WishPartialDto[];

  constructor(partial: Partial<WishlistDto>) {
    Object.assign(this, partial);
  }
}
