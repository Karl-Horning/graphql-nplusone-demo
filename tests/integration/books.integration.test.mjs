import { ApolloServer } from "@apollo/server";
import typeDefs from "../../src/api/schema/index.js";
import resolvers from "../../src/api/resolver/index.js";
import { BooksDataSource } from "../../src/data/index.js";

test("integration: fetches all books from real data source", async () => {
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
                dataSources: {
                    booksDb: new BooksDataSource(),
                    authorsDb: {}, // not needed here
                },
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
