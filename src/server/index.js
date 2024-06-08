const { ApolloServer } = require("@apollo/server");
const { startStandaloneServer } = require("@apollo/server/standalone");
const typeDefs = require("../schema");
const resolvers = require("../resolver");
const { bgBlack, red, yellow } = require("chalk");

let server;

/**
 * Start the server.
 */
const startServer = async () => {
    server = new ApolloServer({
        typeDefs,
        resolvers,
    });

    const { url } = await startStandaloneServer(server);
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
