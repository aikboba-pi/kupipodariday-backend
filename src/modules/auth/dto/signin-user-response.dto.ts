import { ApiProperty } from '@nestjs/swagger';

export class SigninUserResponseDto {
  @ApiProperty({
    description: 'JWT-токен',
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
  })
  access_token: string;
}
