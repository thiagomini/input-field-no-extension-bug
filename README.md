## Description

This is a minimal reproduction of a bug in NestJS GraphQL where Input field-level extensions are not included in the generated schema. Instead, they inherit the extensions defined at the InputType level.

To see the issue in action, run the following command:

```bash
pnpm run start:extensions
```

## Expected vs Actual Behavior

Example Input:

```typescript
import { Extensions, Field, InputType } from '@nestjs/graphql';

@InputType()
@Extensions({ exampleExtension: 'exampleValue' })
export class CreateUserInput {
  @Extensions({ fieldLevelExtension: 123 })
  @Field()
  name: string;
}
```

Expected Schema Output:

```typescript
{
  name: 'CreateUserInput',
  extensions: { exampleExtension: 'exampleValue' },
  fields: [
    {
      name: 'name',
      type: 'String',
      extensions: { fieldLevelExtension: 123 }
    }
  ]
}

```

Actual Schema Output:

```typescript
{
  name: 'CreateUserInput',
  extensions: { exampleExtension: 'exampleValue' },
  fields: [
    {
      name: 'name',
      type: 'String',
      extensions: { exampleExtension: 'exampleValue' } // Incorrectly inherits from InputType
    }
  ]
}

```
