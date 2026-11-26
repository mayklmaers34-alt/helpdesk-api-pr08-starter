import { ApiProperty } from '@nestjs/swagger';
import {
  PRIORITIES,
  TICKET_STATUSES,
  type Priority,
  type TicketStatus,
} from '../ticket.model.js';

/** Заявка до служби технічної підтримки. */
export class TicketEntity {
  /** Ідентифікатор заявки. @example 1 */
  @ApiProperty({ example: 1 })
  readonly id: number;

  /** @example "Не працює проектор" */
  @ApiProperty({ example: 'Не працює проектор' })
  title: string;

  /** @example "Кабель HDMI пошкоджено" */
  @ApiProperty({ example: 'Кабель HDMI пошкоджено', required: false })
  description?: string;

  /** @example "high" */
  @ApiProperty({ enum: PRIORITIES, enumName: 'Priority', example: 'high' })
  priority: Priority;

  @ApiProperty({
    enum: TICKET_STATUSES,
    enumName: 'TicketStatus',
    example: 'open',
  })
  status: TicketStatus;

  /** @example 2 */
  @ApiProperty({ example: 2 })
  authorId: number;

  @ApiProperty({ type: 'integer', nullable: true, description: 'Виконавець' })
  assigneeId: number | null;

  /** @example ["hardware"] */
  @ApiProperty({ type: [String], example: ['hardware'] })
  tags: string[];

  /** @example "2026-11-05T18:46:00.000Z" */
  @ApiProperty({
    type: String,
    format: 'date-time',
    example: '2026-11-05T18:46:00.000Z',
  })
  createdAt: string;

  /** @example "2026-11-05T18:46:00.000Z" */
  @ApiProperty({
    type: String,
    format: 'date-time',
    example: '2026-11-05T18:46:00.000Z',
  })
  updatedAt: string;
}
