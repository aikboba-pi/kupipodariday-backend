import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsBoolean, IsOptional, Min } from 'class-validator';

export class CreateOfferDto {
  @ApiProperty({
    example: 100,
    minimum: 1,
    description: 'Сумма предложения',
  })
  @IsNumber()
  @Min(1)
  amount: number;

  @ApiProperty({
    example: false,
    required: false,
    description: 'Флаг скрытого предложения',
  })
  @IsOptional()
  @IsBoolean()
  hidden?: boolean;

  @ApiProperty({
    example: 1,
    description:
      'Идентификатор вещи (подарка), на которую делается предложение',
  })
  @IsNumber()
  itemId: number;
}
