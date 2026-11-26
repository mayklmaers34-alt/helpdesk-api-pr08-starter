import { Controller, Get, Param, Query } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CurrentUser } from '../auth/current-user.decorator.js';
import { Roles } from '../auth/roles.decorator.js';
import {
  ApiPageResponse,
  ApiProblemResponses,
} from '../common/api/api-docs.decorators.js';
import { ParsePositiveIntPipe } from '../common/http/parse-positive-int.pipe.js';
import { PageQueryDto } from '../common/page-query.dto.js';
import { UserEntity } from './entities/user.entity.js';
import type { User } from './user.model.js';
import { UsersService } from './users.service.js';

@ApiTags('users')
@ApiBearerAuth()
@ApiProblemResponses(401)
@Controller('users')
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Roles('admin')
  @Get()
  @ApiOperation({ summary: 'Отримати список користувачів' })
  @ApiPageResponse(UserEntity, 'Сторінка користувачів')
  @ApiProblemResponses(403)
  listUsers(@Query() page: PageQueryDto) {
    return this.users.list(page);
  }

  /** Статичний маршрут оголошено ДО параметризованого :userId. */
  @Get('me')
  @ApiOperation({ summary: 'Отримати поточного користувача' })
  @ApiResponse({
    status: 200,
    description: 'Поточний користувач',
    type: UserEntity,
  })
  getCurrentUser(@CurrentUser() user: User) {
    return user;
  }

  @Get(':userId')
  @ApiOperation({ summary: 'Отримати користувача' })
  @ApiResponse({ status: 200, description: 'Користувач', type: UserEntity })
  @ApiProblemResponses(400, 404)
  getUser(@Param('userId', ParsePositiveIntPipe) userId: number) {
    return this.users.findOne(userId);
  }
}
