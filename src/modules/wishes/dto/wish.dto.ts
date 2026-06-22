import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsDate,
  IsNotEmpty,
  IsNumber,
  IsString,
  MaxLength,
  Min,
  MinLength,
  ValidateNested,
} from 'class-validator';

import { UserPublicProfileResponseDto } from '../../users/dto/user-public-profile-response.dto';
import { OfferDto } from '../../offers/dto/offer.dto';

export class WishDto {
  @ApiProperty({ example: 1 })
  @IsNumber()
  id: number;

  @ApiProperty({ type: String, format: 'date-time' })
  @IsDate()
  createdAt: Date;

  @ApiProperty({ type: String, format: 'date-time' })
  @IsDate()
  updatedAt: Date;

  @ApiProperty({ example: 'Мечта' })
  @IsString()
  @MinLength(1)
  @MaxLength(250)
  name: string;

  @ApiProperty({ example: 'https://example.com' })
  @IsString()
  @IsNotEmpty()
  link: string;

  @ApiProperty({ example: 'https://example.com/image.png' })
  @IsString()
  @IsNotEmpty()
  image: string;

  @ApiProperty({ example: 1000 })
  @IsNumber()
  @Min(1)
  price: number;

  @ApiProperty({ example: 250 })
  @IsNumber()
  @Min(1)
  raised: number;

  @ApiProperty({ example: 3 })
  @IsNumber()
  copied: number;

  @ApiProperty({ example: 'Описание желания' })
  @IsString()
  @MinLength(1)
  @MaxLength(1024)
  description: string;

  @ApiProperty({ type: () => UserPublicProfileResponseDto })
  @ValidateNested()
  @Type(() => UserPublicProfileResponseDto)
  owner: UserPublicProfileResponseDto;

  @ApiProperty({ type: () => [OfferDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OfferDto)
  offers: OfferDto[];

  constructor(partial: Partial<WishDto>) {
    Object.assign(this, partial);
  }
}
