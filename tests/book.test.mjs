import { ApolloServer } from "@apollo/server";
import typeDefs from "../src/api/schema/index.js";
import resolvers from "../src/api/resolver/index.js";

test("fetches all books", async () => {
    const mockDataSources = {
        booksDb: {
            getBooks: () =>
                Promise.resolve([
                    {
                        bookId: 1,
                        title: "Pride and Prejudice",
                        authorId: 1,
                        year: [1813],
                    },
                ]),
        },
        authorsDb: {},
    };

    const server = new ApolloServer({ typeDefs, resolvers });
    await server.start();

    const res = await server.executeOperation(
        {
            query: `query { books { bookId title } }`,
        },
        {
            contextValue: { dataSources: mockDataSources },
        }
    );

    const data = res.body.singleResult.data;
    const errors = res.body.singleResult.errors;

    // For debugging if needed
    // console.log(JSON.stringify(data, null, 2));

    expect(errors).toBeUndefined();
    expect(data.books).toEqual([
        {
            bookId: 1,
            title: "Pride and Prejudice",
        },
    ]);
});

test("fetches single book by id", async () => {
    const mockDataSources = {
        booksDb: {
            getBookById: (id) =>
                Promise.resolve(
                    id === 1
                        ? {
                              bookId: 1,
                              title: "Pride and Prejudice",
                              authorId: 1,
                              year: [1813],
                          }
                        : null
                ),
        },
        authorsDb: {},
    };

    const server = new ApolloServer({ typeDefs, resolvers });
    await server.start();

    const res = await server.executeOperation(
        {
            query: `query ($id: Int!) { book(id: $id) { bookId title authorId year } }`,
            variables: { id: 1 },
        },
        {
            contextValue: { dataSources: mockDataSources },
        }
    );

    const data = res.body.singleResult.data;
    const errors = res.body.singleResult.errors;

    // For debugging if needed
    // console.log(JSON.stringify(data, null, 2));

    expect(errors).toBeUndefined();
    expect(data.book).toEqual({
        bookId: 1,
        title: "Pride and Prejudice",
        authorId: 1,
        year: [1813],
    });
});
