import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { GraphQLSchemaHost } from '@nestjs/graphql';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.init();
  const { schema } = app.get(GraphQLSchemaHost);

  const allObjects = schema.getTypeMap();
  const inputObjects = Object.values(allObjects).filter(
    (type) => type.constructor.name === 'GraphQLInputObjectType',
  );

  console.debug('GraphQL Input Object Types: %o', inputObjects);
  return allObjects;
}
bootstrap();
