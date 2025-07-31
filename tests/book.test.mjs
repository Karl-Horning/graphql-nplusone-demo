import { ApolloServer } from "@apollo/server";
import typeDefs from "../src/api/schema/index.js";
import resolvers from "../src/api/resolver/index.js";

test("fetches all books", async () => {
    const mockServices = {
        bookService: {
            getAllBooks: () =>
                Promise.resolve([
                    {
                        bookId: 1,
                        title: "Pride and Prejudice",
                        authorId: 1,
                        year: 1813,
                    },
                ]),
        },
        authorService: {}, // not needed for this test
    };

    const server = new ApolloServer({ typeDefs, resolvers });
    await server.start();

    const res = await server.executeOperation(
        {
            query: `query { books { bookId title } }`,
        },
        {
            contextValue: { services: mockServices },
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
    const mockServices = {
        bookService: {
            getBookById: (id) =>
                Promise.resolve(
                    id === 1
                        ? {
                              bookId: 1,
                              title: "Pride and Prejudice",
                              authorId: 1,
                              year: 1813,
                          }
                        : null
                ),
        },
        authorService: {}, // not needed for this test
    };

    const server = new ApolloServer({ typeDefs, resolvers });
    await server.start();

    const res = await server.executeOperation(
        {
            query: `query ($bookId: Int!) {
                book(bookId: $bookId) {
                    bookId
                    title
                    authorId
                    year
                }
            }`,
            variables: { bookId: 1 },
        },
        {
            contextValue: { services: mockServices },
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
        year: 1813,
    });
});
