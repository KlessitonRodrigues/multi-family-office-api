# Multi-Family Office API - AI Coding Assistant Instructions

## Architecture Overview

This is a NestJS API using **Fastify** adapter (not Express), Prisma ORM with PostgreSQL, and Zod for validation. The codebase follows a modular architecture with clear separation between controllers, services, and schemas.

## Key Project Structure

- **Modules**: `/src/modules/` - Feature modules (users, auth) that wire together controllers and services
- **Controllers**: `/src/controllers/` - HTTP route handlers organized by feature
- **Services**: `/src/services/` - Business logic layer
- **Schemas**: `/src/schemas/` - Zod validation schemas and TypeScript types
- **Prisma**: `/prisma/schema.prisma` - Database schema with custom output to `/generated/prisma`

## Critical Patterns

### File Organization

Follow the established pattern:

```
src/
├── modules/[feature]/[feature].module.ts
├── controllers/[feature]/[feature].controller.ts
├── services/[feature]/[feature].service.ts
└── schemas/[feature]/[feature].schema.ts
```

### Import Conventions

- Use `src/` absolute imports (e.g., `import { UserService } from 'src/services/users/user.service'`)
- Type imports use `type` keyword: `import type { CreateUserDto } from 'src/schemas/users/user.schema'`

### Validation & Types

- Use Zod schemas in `/src/schemas/` for validation
- Export TypeScript types with `z.infer<typeof schema>`
- Use interface pattern `I[TypeName] = {}` for TypeScript interfaces
- Example pattern from `user.schema.ts`:

```typescript
export const createUserSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});
export type CreateUserDto = z.infer<typeof createUserSchema>;

// For interfaces, use I prefix
export interface IUserResponse {
  id: number;
  email: string;
  createdAt: Date;
}
```

### Database Integration

- Prisma client output configured to `/generated/prisma`
- Database runs via Docker Compose on port 5432
- Migrations run automatically in Docker via `npx prisma migrate deploy`

## Development Workflow

### Environment Setup

```bash
# Start development environment (includes DB + API)
docker-compose up

# Run tests
npm run test
npm run test:e2e

# Database operations
npx prisma migrate dev
npx prisma studio
```

### Key Commands

- `npm run start:dev` - Development server with watch mode
- `npm run build` - Production build
- `npm run lint` - ESLint with auto-fix
- `npm run format` - Prettier formatting

## Platform-Specific Notes

- Uses **Fastify** not Express - important for middleware and request/response types
- Swagger/OpenAPI available at `/docs` endpoint
- JWT authentication configured in `AuthModule` with 1-day expiration
- PostgreSQL connection via Docker Compose with default credentials

## Testing Conventions

- Unit tests: `*.spec.ts` files alongside source code
- E2E tests: `/test/` directory with `jest-e2e.json` config
- Follow existing test structure in `user.controller.spec.ts`

When implementing new features, always create the full module structure (module, controller, service, schema) and register the module in `AppModule`.
