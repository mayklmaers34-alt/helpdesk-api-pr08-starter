import { ApiProperty } from '@nestjs/swagger';

/** Токен автентифікації. */
export class TokenEntity {
  @ApiProperty({ example: 'd2dd7482-52b1-4ad6-a7cb-ef080dc449d9' })
  accessToken: string;

  @ApiProperty({ enum: ['Bearer'], example: 'Bearer' })
  tokenType: 'Bearer';

  @ApiProperty({ example: 3600 })
  expiresIn: number;
}
