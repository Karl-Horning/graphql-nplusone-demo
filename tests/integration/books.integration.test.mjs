import { ApolloServer } from "@apollo/server";
import typeDefs from "../../src/api/schema/index.js";
import resolvers from "../../src/api/resolver/index.js";
import * as services from "../../src/services/index.js";
import { createAuthorLoader } from "../../src/dataloaders/index.js";
import { sequelize } from "../../src/db/index.js";

beforeAll(async () => {
    // Make sure the DB connection is established and models are synced
    await sequelize.sync();
});

test("integration: fetches all books from real database", async () => {
    const server = new ApolloServer({
        typeDefs,
        resolvers,
    });

    await server.start();

    const res = await server.executeOperation(
        {
            query: `query {
                books {
                    bookId
                    title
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
    expect(data.books.length).toBeGreaterThan(0);
    expect(data.books[0]).toHaveProperty("bookId");
    expect(data.books[0]).toHaveProperty("title");
});

test("integration: fetches author for books using standard resolver", async () => {
    const server = new ApolloServer({ typeDefs, resolvers });
    await server.start();

    const res = await server.executeOperation(
        {
            query: `query {
                books {
                    title
                    author {
                        name
                    }
                }
            }`,
        },
        { contextValue: { services } }
    );

    const data = res.body.singleResult.data;
    const errors = res.body.singleResult.errors;

    expect(errors).toBeUndefined();
    expect(data.books.length).toBeGreaterThan(0);
    expect(data.books[0].author).toHaveProperty("name");
});

test("integration: fetches author for books using DataLoader", async () => {
    const server = new ApolloServer({ typeDefs, resolvers });
    await server.start();

    const res = await server.executeOperation(
        {
            query: `query {
                books {
                    title
                    authorDataloader {
                        name
                    }
                }
            }`,
        },
        {
            contextValue: {
                services,
                loaders: {
                    authorById: createAuthorLoader(),
                },
            },
        }
    );

    const data = res.body.singleResult.data;
    const errors = res.body.singleResult.errors;

    expect(errors).toBeUndefined();
    expect(data.books.length).toBeGreaterThan(0);
    expect(data.books[0].authorDataloader).toHaveProperty("name");
});
