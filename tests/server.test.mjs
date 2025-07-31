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
            query,
        },
        {
            // Provide the mocked data sources in the context for resolvers
            contextValue: { services: mockServices },
        }
    );

    // Extract data and errors from the server response
    const data = res.body.singleResult.data;
    const errors = res.body.singleResult.errors;

    // Optional: Output data for debugging purposes (remove/comment out in production)
    // console.log(data);

    // Assert there are no errors in the GraphQL response
    expect(errors).toBeUndefined();

    // Assert the returned authors array matches the mock data expected structure
    expect(data.authors).toEqual([
        {
            authorId: 1,
            name: "Jane Austen",
        },
    ]);
});
