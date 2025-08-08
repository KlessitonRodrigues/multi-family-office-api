import { FastifyInstance } from 'fastify';
import fastifySwagger from '@fastify/swagger';
import fastifySwaggerUI from '@fastify/swagger-ui';

export async function setupSwagger(app: FastifyInstance) {
  await app.register(fastifySwagger, {
    openapi: {
      info: {
        title: 'API',
        version: '1.0.0',
      },
    },
  });

  await app.register(fastifySwaggerUI, {
    routePrefix: '/docs',
  });
}
