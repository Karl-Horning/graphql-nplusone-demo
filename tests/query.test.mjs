import { ApolloServer } from "@apollo/server";
import typeDefs from "../src/api/schema/index.js";
import resolvers from "../src/api/resolver/index.js";

test("fetches all authors with real query", async () => {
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

    // Execute the query operation on the server, injecting the mock data sources in context
    const res = await server.executeOperation(
        { query },
        { contextValue: { services: mockServices } }
    );

    // Assert there are no errors in the GraphQL response
    expect(res.body.singleResult.errors).toBeUndefined();

    // Assert the data returned matches the mocked authors data
    expect(res.body.singleResult.data.authors).toEqual([
        { authorId: 1, name: "Jane Austen" },
    ]);
});
