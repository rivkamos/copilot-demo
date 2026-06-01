You are building a production-grade Node.js backend project.

Requirements:

1. Use modern Node.js (latest LTS)
2. Use ESM modules (not CommonJS)
3. Use TypeScript for all source code
4. Use Express (or Fastify if preferred modern alternative)
5. Project structure must follow clean architecture principles:
   - src/
     - controllers/
     - services/
     - routes/
     - models/
     - utils/
6. Use environment variables via dotenv
7. Add ESLint + Prettier with strict configuration
8. Add Jest for unit testing
9. All endpoints must have:
   - validation layer
   - error handling middleware
10. No inline business logic in routes
11. Use async/await only
12. Code must be production ready (no demo shortcuts)
13. Always generate:
   - package.json scripts
   - README.md with setup instructions

When generating code:
- Prefer modern syntax
- Avoid deprecated libraries
- Keep files small and modular
- Follow consistent naming conventions (camelCase for JS, PascalCase for classes)