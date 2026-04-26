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

test("fetches author for a book using standard resolver", async () => {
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
        authorService: {
            getAuthorById: (id) =>
                Promise.resolve(
                    id === 1 ? { authorId: 1, name: "Jane Austen" } : null
                ),
        },
    };

    const server = new ApolloServer({ typeDefs, resolvers });
    await server.start();

    const res = await server.executeOperation(
        {
            query: `query {
                books {
                    title
                    year
                    author {
                        name
                    }
                }
            }`,
        },
        { contextValue: { services: mockServices } }
    );

    const data = res.body.singleResult.data;
    const errors = res.body.singleResult.errors;

    expect(errors).toBeUndefined();
    expect(data.books[0].author).toEqual({ name: "Jane Austen" });
});

test("fetches author for a book using DataLoader", async () => {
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
        authorService: {},
    };

    const mockLoaders = {
        authorById: {
            load: (authorId) =>
                Promise.resolve(
                    authorId === 1 ? { authorId: 1, name: "Jane Austen" } : null
                ),
        },
    };

    const server = new ApolloServer({ typeDefs, resolvers });
    await server.start();

    const res = await server.executeOperation(
        {
            query: `query {
                books {
                    title
                    year
                    authorDataloader {
                        name
                    }
                }
            }`,
        },
        { contextValue: { services: mockServices, loaders: mockLoaders } }
    );

    const data = res.body.singleResult.data;
    const errors = res.body.singleResult.errors;

    expect(errors).toBeUndefined();
    expect(data.books[0].authorDataloader).toEqual({ name: "Jane Austen" });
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
