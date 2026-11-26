import { ApiProperty } from '@nestjs/swagger';
import type { Role } from '../user.model.js';

/** Користувач системи. */
export class UserEntity {
  @ApiProperty({ example: 2 })
  readonly id: number;

  @ApiProperty({ example: 'Коваль Марія Олегівна' })
  fullName: string;

  @ApiProperty({ example: 'm.koval@college.example.ua' })
  email: string;

  @ApiProperty({ enum: ['student', 'teacher', 'admin'], example: 'teacher' })
  role: Role;
}
