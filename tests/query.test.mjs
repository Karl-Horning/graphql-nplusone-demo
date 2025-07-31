import { ApolloServer } from "@apollo/server";
import typeDefs from "../src/api/schema/index.js";
import resolvers from "../src/api/resolver/index.js";

test("fetches all authors with real query", async () => {
    // Mock data sources to simulate database calls
    const mockDataSources = {
        authorsDb: {
            // Simulate getAuthors method returning a Promise with author data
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
        booksDb: {}, // No book data needed for this test
    };

    // Create a new ApolloServer instance with the real schema and resolvers
    const server = new ApolloServer({ typeDefs, resolvers });
    await server.start(); // Start the server before executing operations

    // Define the actual GraphQL query string to fetch authors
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
        { contextValue: { dataSources: mockDataSources } }
    );

    // Assert there are no errors in the GraphQL response
    expect(res.body.singleResult.errors).toBeUndefined();

    // Assert the data returned matches the mocked authors data
    expect(res.body.singleResult.data.authors).toEqual([
        { authorId: 1, name: "Jane Austen" },
    ]);
});
