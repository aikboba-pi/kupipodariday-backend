import { ApiProperty } from '@nestjs/swagger';
import {
  IsDate,
  IsNotEmpty,
  IsNumber,
  IsString,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export class WishPartialDto {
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

  constructor(partial: Partial<WishPartialDto>) {
    Object.assign(this, partial);
  }
}
