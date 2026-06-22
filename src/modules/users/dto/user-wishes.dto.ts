import { ApiProperty } from '@nestjs/swagger';
import {
  IsNumber,
  IsString,
  IsUrl,
  IsDateString,
  IsArray,
  Length,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { OfferDto } from '../../offers/dto/offer.dto';

export class UserWishesDto {
  @ApiProperty({ example: 1 })
  @IsNumber()
  id: number;

  @ApiProperty({ example: '2023-01-01T12:00:00.000Z' })
  @IsDateString()
  createdAt: string;

  @ApiProperty({ example: '2023-01-01T13:00:00.000Z' })
  @IsDateString()
  updatedAt: string;

  @ApiProperty({
    example: 'Игровая приставка',
    minLength: 1,
    maxLength: 250,
  })
  @IsString()
  @Length(1, 250)
  name: string;

  @ApiProperty({ example: 'https://example.com/item' })
  @IsUrl()
  link: string;

  @ApiProperty({ example: 'https://example.com/image.jpg' })
  @IsUrl()
  image: string;

  @ApiProperty({ example: 50000, minimum: 1 })
  @IsNumber()
  @Min(1)
  price: number;

  @ApiProperty({ example: 1500, minimum: 1 })
  @IsNumber()
  @Min(1)
  raised: number;

  @ApiProperty({ example: 5 })
  @IsNumber()
  copied: number;

  @ApiProperty({
    example: 'Описание желаемого подарка',
    minLength: 1,
    maxLength: 1024,
  })
  @IsString()
  @Length(1, 1024)
  description: string;

  @ApiProperty({
    type: [OfferDto], // Ссылка на схему Offer
    description: 'Список предложений от других пользователей',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OfferDto)
  offers: OfferDto[];
}
