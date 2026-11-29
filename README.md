# Library Management System

## Schema Decisions

The Book model references Genre using a foreign key (genreId) instead of embedding genre information directly into the Book model.

Reasons:

1. Reduces duplicate data.
2. Improves data consistency.
3. Makes updates easier.
4. Follows database normalization principles.
5. Allows efficient querying of books by genre.