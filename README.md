Library Management System

Schema Decisions

The Book model references Genre using a foreign key (genreId) instead of embedding genre information directly into the Book model.

Reasons:

- Reduces duplicate data.
- Improves data consistency.
- Makes updates easier.
- Follows database normalization principles.
- Allows efficient querying of books by genre.