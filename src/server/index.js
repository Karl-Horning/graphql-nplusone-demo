const dotenv = require("dotenv");
const { ApolloServer } = require("@apollo/server");
const { startStandaloneServer } = require("@apollo/server/standalone");
const typeDefs = require("../api/schema");
const resolvers = require("../api/resolver");
const { AuthorsDataSource, BooksDataSource } = require("../data");
const { bgBlack, yellow } = require("chalk");

// Load environment variables from .env file
dotenv.config();

// Get the port number from the environment variables, or use 4000 as the default
const port = parseInt(process.env.PORT, 10) || 4000;

let server;

/**
 * Start the server.
 */
const startServer = async () => {
    server = new ApolloServer({
        typeDefs,
        resolvers,
    });

    const { url } = await startStandaloneServer(server, {
        context: async () => {
            const { cache } = server;
            return {
                dataSources: {
                    authorsDb: new AuthorsDataSource({ cache }),
                    booksDb: new BooksDataSource({ cache }),
                },
            };
        },
        listen: { port },
    });
    console.log(bgBlack(`\n🚀 Server ready at ${url}\n`));
};

/**
 * Shut down the server on receiving a shutdown signal.
 */
const shutdownServer = () => {
    console.log(yellow("\nReceived shutdown signal. Closing server..."));
    if (server) {
        server.stop().then(() => {
            console.log("Server closed. Goodbye! 👋");
            process.exit(0);
        });
    } else {
        console.log("Server not running. Goodbye! 👋");
        process.exit(0);
    }
};

// Handle forced shutdown (Ctrl+C)
process.on("SIGINT", shutdownServer);

module.exports = startServer;
