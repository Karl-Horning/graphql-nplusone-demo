import { ApolloServer } from "@apollo/server";
import typeDefs from "../src/api/schema/index.js";
import resolvers from "../src/api/resolver/index.js";

test("fetches all authors", async () => {
    const mockDataSources = {
        authorsDb: {
            getAuthors: () =>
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
        booksDb: {},
    };

    const server = new ApolloServer({ typeDefs, resolvers });
    await server.start();

    const res = await server.executeOperation(
        {
            query: `query { authors { authorId name } }`,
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
    expect(data.authors).toEqual([
        {
            authorId: 1,
            name: "Jane Austen",
        },
    ]);
});

test("fetches single author by ID", async () => {
    const mockDataSources = {
        authorsDb: {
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
        booksDb: {},
    };

    const server = new ApolloServer({ typeDefs, resolvers });
    await server.start();

    const res = await server.executeOperation(
        {
            query: `query ($id: Int!) { author(id: $id) { authorId name birthDate deathDate bio } }`,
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
    expect(data.author).toEqual({
        authorId: 1,
        name: "Jane Austen",
        birthDate: "1775-12-16",
        deathDate: "1817-07-18",
        bio: "...",
    });
});
