# API Rules

## REST Conventions
- **Must** use correct HTTP status codes: 200 for success, 201 for created, 400 for bad request, 404 for not found, 500 for server error
- **Must** return consistent error response format: `{ "error": { "code": string, "message": string } }`

## Security
- **Must** require authentication on all non-public endpoints using Bearer token middleware

## Performance
- **Should** implement rate limiting on all public-facing endpoints (max 100 requests per minute)

## Pagination
- **Must** paginate all list endpoints — return `{ data: T[], pagination: { page, pageSize, total } }`
