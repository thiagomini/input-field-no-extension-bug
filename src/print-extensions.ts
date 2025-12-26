import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { GraphQLSchemaHost } from '@nestjs/graphql';
import * as assert from 'node:assert';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.init();
  const { schema } = app.get(GraphQLSchemaHost);

  const allObjects = schema.getTypeMap();
  const userObjectType = allObjects['User'];
  const userFields =
    'getFields' in userObjectType ? userObjectType.getFields() : {};

  const userFieldExtensions = Object.entries(userFields).reduce(
    (acc, [fieldName, field]) => {
      acc[fieldName] = field.extensions || null;
      return acc;
    },
    {} as Record<string, any>,
  );

  console.debug('GraphQL User Object Fields: %o', userFieldExtensions);
  assert.deepEqual(userFieldExtensions.status, {
    complexity: undefined,
    isPublic: true,
  });
}
bootstrap();
