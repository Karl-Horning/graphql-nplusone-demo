import { ApolloServer } from "@apollo/server";
import typeDefs from "../../src/api/schema/index.js";
import resolvers from "../../src/api/resolver/index.js";
import * as services from "../../src/services/index.js";
import { createBooksByAuthorLoader } from "../../src/dataloaders/index.js";
import { sequelize } from "../../src/db/index.js";

beforeAll(async () => {
    // Make sure the DB connection is established and models are synced
    await sequelize.sync();
});

test("integration: fetches all authors from real database", async () => {
    const server = new ApolloServer({
        typeDefs,
        resolvers,
    });

    await server.start();

    const res = await server.executeOperation(
        {
            query: `query {
                authors {
                    authorId
                    name
                }
            }`,
        },
        {
            contextValue: {
                services,
            },
        }
    );

    const data = res.body.singleResult.data;
    const errors = res.body.singleResult.errors;

    // For debugging if needed
    // console.log(JSON.stringify(data, null, 2));

    expect(errors).toBeUndefined();
    expect(data.authors.length).toBeGreaterThan(0);
    expect(data.authors[0]).toHaveProperty("authorId");
    expect(data.authors[0]).toHaveProperty("name");
});

test("integration: fetches books for authors using standard resolver", async () => {
    const server = new ApolloServer({ typeDefs, resolvers });
    await server.start();

    const res = await server.executeOperation(
        {
            query: `query {
                authors {
                    name
                    books {
                        title
                        year
                    }
                }
            }`,
        },
        { contextValue: { services } }
    );

    const data = res.body.singleResult.data;
    const errors = res.body.singleResult.errors;

    expect(errors).toBeUndefined();
    expect(data.authors.length).toBeGreaterThan(0);
    expect(Array.isArray(data.authors[0].books)).toBe(true);
});

test("integration: fetches books for authors using DataLoader", async () => {
    const server = new ApolloServer({ typeDefs, resolvers });
    await server.start();

    const res = await server.executeOperation(
        {
            query: `query {
                authors {
                    name
                    booksDataloader {
                        title
                        year
                    }
                }
            }`,
        },
        {
            contextValue: {
                services,
                loaders: {
                    booksByAuthorId: createBooksByAuthorLoader(),
                },
            },
        }
    );

    const data = res.body.singleResult.data;
    const errors = res.body.singleResult.errors;

    expect(errors).toBeUndefined();
    expect(data.authors.length).toBeGreaterThan(0);
    expect(Array.isArray(data.authors[0].booksDataloader)).toBe(true);
});
