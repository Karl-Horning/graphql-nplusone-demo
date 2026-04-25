# graphql-nplusone-demo

A GraphQL API demonstrating the N+1 query problem and its resolution using DataLoader — with side-by-side resolver comparisons and per-request batching.

## Stack

- **Apollo Server v5**
- **DataLoader 2**
- **Sequelize 6** (ORM)
- **SQLite** (zero-config local database)
- **Node.js** with ES Modules
- **Jest** for unit and integration tests

## Notable decisions

**Per-request DataLoader instantiation** — Loaders are created fresh on every request inside `createContext`. This scopes the DataLoader cache to a single request, preventing cross-request cache contamination and memory leaks that would occur if loaders were module-level singletons.

**Parallel schema fields** — Both `Author` and `Book` expose two resolver variants: `books`/`booksDataloader` and `author`/`authorDataloader`. This lets you run the same query in both modes and compare the SQL logs directly, making the before/after difference observable without switching branches or modifying code.

**Services layer** — Database access is handled by `authorService` and `bookService`, keeping resolvers and DataLoaders thin. DataLoaders handle batching only; services handle querying. This mirrors the separation of concerns used in production GraphQL APIs.

## Getting started

### Prerequisites

- Node.js 18 or higher
- npm

### Install dependencies

```bash
npm install
```

### Seed the database

```bash
npm run seed
```

### Start the server

```bash
npm run dev
```

Server runs on `http://localhost:4000`. Open Apollo Sandbox to explore the API.

## Scripts

| Script | Description |
| --- | --- |
| `dev` | Start the development server with hot reload |
| `start` | Start the server |
| `seed` | Seed the SQLite database with sample authors and books |
| `test` | Run the test suite |

## Example queries

The schema exposes parallel fields on each type so you can observe the difference between an unoptimised resolver and a DataLoader-backed one directly in the logs.

### N+1 problem — authors fetching books

```graphql
query Authors {
  authors {
    name
    books {
      title
      year
    }
  }
}
```

Logs:

```text
Fetching books for author ID: 1
Fetching books for author ID: 2
...
Fetching books for author ID: 10
```

### Resolved with DataLoader — batched book fetch

```graphql
query AuthorsDataloader {
  authors {
    name
    booksDataloader {
      title
      year
    }
  }
}
```

Logs:

```text
Batching book fetch for author IDs: 1, 2, ..., 10
```

### N+1 problem — books fetching authors

```graphql
query Books {
  books {
    title
    year
    author {
      name
    }
  }
}
```

Logs:

```text
Fetching author with ID: 1
Fetching author with ID: 1
...
Fetching author with ID: 10
```

### Resolved with DataLoader — batched author fetch

```graphql
query BooksDataloader {
  books {
    title
    year
    authorDataloader {
      name
    }
  }
}
```

Logs:

```text
Batching author fetch for IDs: 1, 2, ..., 10
```

## Further reading

- [graphql/dataloader](https://github.com/graphql/dataloader)
- [DataLoader and the Problem it Solves in GraphQL](https://youtu.be/ld2_AS4l19g)
- [Solving the N+1 Problem for GraphQL through Batching — Shopify Engineering](https://shopify.engineering/solving-the-n-1-problem-for-graphql-through-batching)

## License

Released under the [MIT License](./LICENSE) by [Karl Horning](https://github.com/Karl-Horning).
