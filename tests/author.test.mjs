import { ApolloServer } from "@apollo/server";
import typeDefs from "../src/api/schema/index.js";
import resolvers from "../src/api/resolver/index.js";

test("fetches all authors", async () => {
    const mockServices = {
        authorService: {
            getAllAuthors: () =>
                Promise.resolve([
                    {
                        authorId: 1,
                        name: "Jane Austen",
                        birthDate: "1775-12-16",
                        deathDate: "1817-07-18",
                        bio: "...",
                    },
                ]),
        },
        bookService: {}, // not needed for this test
    };

    const server = new ApolloServer({ typeDefs, resolvers });
    await server.start();

    const query = `
        query {
            authors {
                authorId
                name
            }
        }
    `;

    const res = await server.executeOperation(
        {
            query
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
    expect(data.authors).toEqual([
        {
            authorId: 1,
            name: "Jane Austen",
        },
    ]);
});

test("fetches books for an author using standard resolver", async () => {
    const mockServices = {
        authorService: {
            getAllAuthors: () =>
                Promise.resolve([{ authorId: 1, name: "Jane Austen" }]),
        },
        bookService: {
            getBooksByAuthorId: (authorId) =>
                Promise.resolve(
                    authorId === 1
                        ? [
                              {
                                  bookId: 1,
                                  title: "Pride and Prejudice",
                                  authorId: 1,
                                  year: 1813,
                              },
                          ]
                        : []
                ),
        },
    };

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
        { contextValue: { services: mockServices } }
    );

    const data = res.body.singleResult.data;
    const errors = res.body.singleResult.errors;

    expect(errors).toBeUndefined();
    expect(data.authors[0].books).toEqual([
        { title: "Pride and Prejudice", year: 1813 },
    ]);
});

test("fetches books for an author using DataLoader", async () => {
    const mockServices = {
        authorService: {
            getAllAuthors: () =>
                Promise.resolve([{ authorId: 1, name: "Jane Austen" }]),
        },
        bookService: {},
    };

    const mockLoaders = {
        booksByAuthorId: {
            load: (authorId) =>
                Promise.resolve(
                    authorId === 1
                        ? [
                              {
                                  bookId: 1,
                                  title: "Pride and Prejudice",
                                  authorId: 1,
                                  year: 1813,
                              },
                          ]
                        : []
                ),
        },
    };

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
        { contextValue: { services: mockServices, loaders: mockLoaders } }
    );

    const data = res.body.singleResult.data;
    const errors = res.body.singleResult.errors;

    expect(errors).toBeUndefined();
    expect(data.authors[0].booksDataloader).toEqual([
        { title: "Pride and Prejudice", year: 1813 },
    ]);
});

test("fetches single author by ID", async () => {
    const mockServices = {
        authorService: {
            getAuthorById: (id) =>
                Promise.resolve(
                    id === 1
                        ? {
                              authorId: 1,
                              name: "Jane Austen",
                              birthDate: "1775-12-16",
                              deathDate: "1817-07-18",
                              bio: "...",
                          }
                        : null
                ),
        },
        bookService: {},
    };

    const server = new ApolloServer({ typeDefs, resolvers });
    await server.start();

    const res = await server.executeOperation(
        {
            query: `query ($authorId: Int!) {
                author(authorId: $authorId) {
                    authorId
                    name
                    birthDate
                    deathDate
                    bio
                }
            }`,
            variables: { authorId: 1 },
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
    expect(data.author).toEqual({
        authorId: 1,
        name: "Jane Austen",
        birthDate: "1775-12-16",
        deathDate: "1817-07-18",
        bio: "...",
    });
});
