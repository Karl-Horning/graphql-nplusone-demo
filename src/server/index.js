import { config } from "dotenv";
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import typeDefs from "../api/schema/index.js";
import resolvers from "../api/resolver/index.js";
import { createContext } from "../api/context/index.js";
// Load environment variables from .env file
config();

// Get the port number from the environment variables, or use 4000 as the default
const port = parseInt(process.env.PORT, 10) || 4000;

let server;

/**
 * Starts the Apollo server and begins listening for requests.
 */
const startServer = async () => {
    server = new ApolloServer({
        typeDefs,
        resolvers,
    });

    const { url } = await startStandaloneServer(server, {
        context: createContext,
        listen: { port },
    });
    console.log(`\n🚀 Server ready at ${url}\n`);
};

/**
 * Shuts down the Apollo server gracefully on receiving a shutdown signal.
 */
const shutdownServer = () => {
    console.log("\nReceived shutdown signal. Closing server...");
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

export default startServer;
