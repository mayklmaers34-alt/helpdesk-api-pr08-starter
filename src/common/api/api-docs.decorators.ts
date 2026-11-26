import { applyDecorators } from '@nestjs/common';
import {
  ApiExtraModels,
  ApiQuery,
  ApiResponse,
  getSchemaPath,
} from '@nestjs/swagger';
import { ProblemDetailsEntity } from '../http/problem-details.entity.js';

export function ApiProblemResponses(...codes: number[]) {
  return applyDecorators(
    ApiExtraModels(ProblemDetailsEntity),
    ...codes.map((status) =>
      ApiResponse({
        status,
        description: `Помилка ${status}`,
        content: {
          'application/problem+json': {
            schema: { $ref: getSchemaPath(ProblemDetailsEntity) },
          },
        },
      }),
    ),
  );
}

export function ApiPageResponse(model: Function, description: string) {
  return applyDecorators(
    ApiExtraModels(model),
    ApiQuery({ name: 'page', required: false, type: Number, example: 1 }),
    ApiQuery({
      name: 'pageSize',
      required: false,
      type: Number,
      example: 10,
    }),
    ApiResponse({
      status: 200,
      description,
      schema: {
        type: 'object',
        required: ['items', 'page', 'pageSize', 'total'],
        properties: {
          items: { type: 'array', items: { $ref: getSchemaPath(model) } },
          page: { type: 'number', example: 1 },
          pageSize: { type: 'number', example: 10 },
          total: { type: 'number', example: 100 },
        },
      },
    }),
  );
}

export function ApiCreatedWithLocation(model: Function, description: string) {
  return applyDecorators(
    ApiExtraModels(model),
    ApiResponse({
      status: 201,
      description,
      type: model,
      headers: {
        Location: {
          description: 'URI створеного ресурсу',
          schema: { type: 'string', example: '/api/v1/tickets/1' },
        },
      },
    }),
  );
}
