import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/** Помилка API у форматі Problem Details for HTTP APIs (RFC 9457). */
export class ProblemDetailsEntity {
  @ApiProperty({ example: 'about:blank' })
  type: string;

  @ApiProperty({ example: 'Ресурс не знайдено' })
  title: string;

  @ApiProperty({ example: 404 })
  status: number;

  @ApiPropertyOptional({ example: 'Заявку з id=99 не знайдено' })
  detail?: string;

  @ApiProperty({ example: '/api/v1/tickets/99' })
  instance: string;

  @ApiPropertyOptional({ example: '1c1e9b64-35b1-42b9-bd2b-6e45a8e2018f' })
  requestId?: string;
}
