import { ApiProperty } from '@nestjs/swagger';

/** Коментар до заявки. */
export class CommentEntity {
  @ApiProperty({ example: 1 })
  readonly id: number;

  @ApiProperty({ example: 1 })
  ticketId: number;

  @ApiProperty({ example: 2 })
  authorId: number;

  @ApiProperty({ example: 'Перевірте, будь ласка, кабель HDMI.' })
  text: string;

  @ApiProperty({
    type: String,
    format: 'date-time',
    example: '2026-11-05T18:46:00.000Z',
  })
  createdAt: string;
}
