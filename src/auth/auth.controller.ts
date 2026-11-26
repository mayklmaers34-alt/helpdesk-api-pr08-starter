import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import {
  ApiExtension,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ApiProblemResponses } from '../common/api/api-docs.decorators.js';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';
import { TokenEntity } from './entities/token.entity.js';
import { Public } from './public.decorator.js';

@ApiTags('auth')
@ApiProblemResponses(401)
@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Вхід у систему', security: [] })
  @ApiResponse({ status: 200, description: 'Токен доступу', type: TokenEntity })
  @ApiProblemResponses(422)
  @ApiExtension('x-kss-action', true)
  login(@Body() dto: LoginDto) {
    return this.auth.login(dto.email, dto.password);
  }
}
