# Database Rules

## Migrations
- **Must** create a migration file for every schema change — never modify the database schema manually

## Indexing
- **Must** add database indexes on all columns used in WHERE clauses or JOIN conditions

## Data Integrity
- **Must** use soft deletes (set `deleted_at` timestamp) — never use hard DELETE statements

## Transactions
- **Should** wrap multi-table operations in database transactions to ensure atomicity

## Connection Management
- **Must** use connection pooling — never create individual database connections per request
