# Project Rules

## Build & Test
- Always run `npm run lint` before committing
- Run `npm test` to execute the test suite before pushing

## TypeScript Standards
- **Must** use `const` over `let` whenever the variable is not reassigned
- **Must** use strict TypeScript — enable `strict: true` in tsconfig and avoid `any` types
- **Should** prefer `async/await` over `.then()` chains for readability
