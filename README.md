# 📈 GraphQL N+1 Demo

---

## 📖 Table of Contents

- [📈 GraphQL N+1 Demo](#-graphql-n1-demo)
  - [📖 Table of Contents](#-table-of-contents)
  - [🤓 Overview](#-overview)
  - [🧠 Learning Goals](#-learning-goals)
  - [🚀 Getting Started](#-getting-started)
    - [Prerequisites](#prerequisites)
    - [Install dependencies](#install-dependencies)
    - [Seed the database](#seed-the-database)
    - [Start the server](#start-the-server)
  - [📁 Project Structure](#-project-structure)
  - [⚙️ Context and Loaders](#️-context-and-loaders)
  - [🪵 Example Queries and Logs](#-example-queries-and-logs)
  - [📌 To Do](#-to-do)
  - [📚 Further Reading](#-further-reading)
    - [🔗 Library](#-library)
    - [📘 Articles](#-articles)
    - [🎥 Videos](#-videos)
  - [📄 Licence](#-licence)
  - [👤 Author](#-author)

---

## 🤓 Overview

An example GraphQL project that demonstrates the **N+1 query problem** and shows how to solve it using **DataLoader** with **Apollo Server**, **Sequelize**, and **SQLite**.

This project is designed to help you understand:

- What the N+1 problem looks like in practice
- Why it's a performance issue
- How **DataLoader** resolves it through batching and caching

---

## 🧠 Learning Goals

This repo is for developers learning GraphQL, especially those who want to understand how resolvers work and why query optimisation matters. You'll learn:

- How unoptimised resolvers can trigger repeated SQL queries
- What the logs look like when the N+1 problem is present
- How to apply **DataLoader** to reduce query duplication
- How the resolver pattern works with Sequelize and Apollo Server
- How context and services can be used to structure a GraphQL API

---

## 🚀 Getting Started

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

This populates a local SQLite database with sample authors and books.

### Start the server

```bash
npm run dev
```

Server runs on `http://localhost:4000/`.

You can explore the API using Apollo Sandbox or any GraphQL client.

---

## 📁 Project Structure

```bash
scripts/
  └─ seed.js                  # Populates the SQLite database

src/
├─ api/
│  ├─ context/                # Creates context with DataLoaders and services
│  ├─ resolver/               # Root resolvers for GraphQL queries
│  └─ schema/                 # Type definitions
├─ data/
│  ├─ authors.json            # Source data for seeding
│  └─ books.json
├─ dataloaders/
│  ├─ authorLoader.js         # Batches book->author lookups
│  ├─ bookLoader.js           # Batches author->books lookups
│  └─ index.js
├─ db/
│  ├─ dev.db                  # SQLite database
│  ├─ index.js                # Sequelize initialisation
│  └─ models/
│     ├─ author.js
│     └─ book.js
├─ services/
│  ├─ authorService.js        # Abstracted logic for author lookups
│  └─ bookService.js
└─ index.js                   # Server entry point

tests/
├─ integration/               # GraphQL-level integration tests
├─ author.test.mjs
├─ book.test.mjs
└─ query.test.mjs

jest.config.js
```

---

## ⚙️ Context and Loaders

The GraphQL context is used to provide access to shared utilities like DataLoaders and service modules:

```js
export const createContext = async () => {
  return {
    services,
    loaders: {
      authorById: createAuthorLoader(),
      booksByAuthorId: createBooksByAuthorLoader(),
    },
  };
};
```

**Why use loaders here?**
Each GraphQL request creates a fresh set of loaders. This ensures caching and batching are scoped per request, preventing memory leaks and cross-request contamination.

---

## 🪵 Example Queries and Logs

Below are sample GraphQL queries with the **before** and **after** logs so you can see the N+1 problem in action and how batching resolves it.

<details>
<summary><strong>🔁 N+1 Problem Example</strong></summary>

```graphql
query Authors {
  authors {
    name
    books {
      year
      title
    }
  }
}
```

Logs:

```bash
📚 Fetching books for author ID: 1
📚 Fetching books for author ID: 2
...
📚 Fetching books for author ID: 10
```

</details>

<details>
<summary><strong>✅ Optimised with DataLoader</strong></summary>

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

```bash
📦 Batching book fetch for author IDs: 1, 2, ..., 10
```

</details>

<details>
<summary><strong>📚 Books triggering author N+1 problem</strong></summary>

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

```bash
🔍 Fetching author with ID: 1
🔍 Fetching author with ID: 1
...
🔍 Fetching author with ID: 10
```

</details>

<details>
<summary><strong>✅ Books using batched author lookup</strong></summary>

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

```bash
📦 Batching author fetch for IDs: 1, 2, ..., 10
```

</details>

---

## 📌 To Do

- [x] **Restructure folder layout** to improve project hierarchy
  *Branch: `refactor/restructure-folders`*
- [x] **Migrate to ES Modules** (`import/export`) instead of CommonJS
  *Branch: `refactor/use-esm-imports`*
- [x] **Extract GraphQL context** to a separate module for clarity and reuse
  *Branch: `refactor/extract-context`*
- [x] **Move mock data to SQLite** to support more realistic querying
  *Branch: `feat/use-sqlite`*
- [x] **Add logging to demonstrate N+1 problem** before optimisation
  *Branch: `feat/nplusone-logging`*
- [x] **Implement DataLoader** to resolve the N+1 problem
  *Branch: `feat/add-dataloader`*
- [x] **Add logging after optimisation** to show the improved query behaviour
  *Branch: `feat/add-dataloader`*
- [x] **Add tests** to ensure correct behaviour and prevent regressions
  *Branch: `test/add-coverage`*
- [x] **Run `npm audit` and address vulnerabilities** (if any)
  *Branch: `chore/npm-audit`*
- [x] **Run `npx npm-check-updates -u` and update packages**, then `npm i` to install the updates
  *Branch: `chore/npm-audit`*
- [x] **Provide example GraphQL queries**, including:

  - One that triggers the N+1 problem
  - One that shows the optimised query using DataLoader
    *Branch: `feat/add-dataloader`*

---

## 📚 Further Reading

The following resources helped shape this project and explain the N+1 problem well.

### 🔗 Library

- [graphql/dataloader](https://github.com/graphql/dataloader)

### 📘 Articles

- [Handling the N+1 problem – Apollo](https://www.apollographql.com/docs/federation/entities-advanced/#handling-the-n1-problem)
- [How to solve the GraphQL n+1 problem – Hygraph](https://hygraph.com/blog/graphql-n-1-problem)
- [Solving the N+1 Problem – Shopify Engineering](https://shopify.engineering/solving-the-n-1-problem-for-graphql-through-batching)
- [Using DataLoader in GraphQL – Oliha.dev](https://oliha.dev/articles/using-dataloader-in-graphql/)
- [How to Avoid the N+1 Problem – freeCodeCamp](https://www.freecodecamp.org/news/n-plus-one-query-problem/)
- [Federation and the N+1 Problem – Apollo](https://www.apollographql.com/docs/technotes/TN0019-federation-n-plus-1/)

### 🎥 Videos

- [📹 DataLoader and the Problem it Solves in GraphQL](https://youtu.be/ld2_AS4l19g)
- [📹 Batching GraphQL Requests with DataLoader](https://youtu.be/-uSDpEp5uJc)

---

## 📄 Licence

MIT © 2025 Karl Horning

---

## 👤 Author

Made with ❤️ by [Karl Horning](https://github.com/Karl-Horning)
