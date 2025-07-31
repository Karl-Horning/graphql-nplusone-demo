import { ApolloServer } from "@apollo/server";
import typeDefs from "../../src/api/schema/index.js";
import resolvers from "../../src/api/resolver/index.js";
import { AuthorsDataSource } from "../../src/data/index.js";

test("integration: fetches all authors from real data source", async () => {
    const server = new ApolloServer({
        typeDefs,
        resolvers,
    });

    await server.start();

    const res = await server.executeOperation(
        {
            query: `query {
                authors {
                    authorId
                    name
                }
            }`,
        },
        {
            contextValue: {
                dataSources: {
                    authorsDb: new AuthorsDataSource(),
                    booksDb: {}, // not needed here
                },
            },
        }
    );

    const data = res.body.singleResult.data;
    const errors = res.body.singleResult.errors;

    // For debugging if needed
    // console.log(JSON.stringify(data, null, 2));

    expect(errors).toBeUndefined();
    expect(data.authors.length).toBeGreaterThan(0);
    expect(data.authors[0]).toHaveProperty("authorId");
    expect(data.authors[0]).toHaveProperty("name");
});
