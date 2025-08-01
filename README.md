# graphql-n-plus-one-problem-example

 An example of GraphQL's n + 1 problem

## TODO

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
- [ ] **Implement DataLoader** to resolve the N+1 problem
  *Branch: `feat/add-dataloader`*
- [ ] **Add logging after optimisation** to show the improved query behaviour
  *Branch: `feat/post-dataloader-logs`*
- [ ] **Provide example GraphQL queries**, including:

  - One that triggers the N+1 problem
  - One that shows the optimised query using DataLoader
    *Branch: `docs/example-queries`*
- [x] **Add tests** to ensure correct behaviour and prevent regressions
  *Branch: `test/add-coverage`*
- [x] **Run `npm audit` and address vulnerabilities** (if any)
  *Branch: `chore/npm-audit`*
- [x] **Run `npx npm-check-updates -u` and update packages**, then `npm i` to install the updates
  *Branch: `chore/npm-audit`*
