import { ApolloServer } from "@apollo/server";
import typeDefs from "../src/api/schema/index.js";
import resolvers from "../src/api/resolver/index.js";

test("fetches all authors", async () => {
    // Mock data sources to simulate database calls without hitting real DB
    const mockDataSources = {
        authorsDb: {
            // Mock getAuthors method to return a fixed list of authors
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
        booksDb: {}, // Empty booksDb since it's not used in this test
    };

    // Initialise ApolloServer with the schema and resolvers
    const server = new ApolloServer({ typeDefs, resolvers });

    // Start the server before executing operations
    await server.start();

    // Execute a GraphQL query operation to fetch authors with only id and name
    const res = await server.executeOperation(
        {
            query: `query { authors { authorId name } }`,
        },
        {
            // Provide the mocked data sources in the context for resolvers
            contextValue: { dataSources: mockDataSources },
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
