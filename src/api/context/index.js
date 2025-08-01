import * as services from "../../services/index.js";
import * as loaders from "../../dataloaders/index.js";

const { createAuthorLoader, createBooksByAuthorLoader } = loaders;

/**
 * Constructs the GraphQL context object.
 *
 * This function is called once per incoming request.
 * It attaches shared services and request-scoped DataLoaders
 * to the context so they can be accessed in resolvers.
 *
 * DataLoaders are recreated per request to:
 * - Prevent cache leaking between users.
 * - Ensure batching only occurs within a single request lifecycle.
 *
 * @returns {Promise<object>} The context object including services and DataLoaders.
 */
export const createContext = async () => {
    return {
        // Expose all service modules to resolvers
        services,

        // Initialise new DataLoaders for this request
        loaders: {
            // Batches and caches getAuthorById calls
            authorById: createAuthorLoader(),

            // Batches and caches getBooksByAuthorId calls
            booksByAuthorId: createBooksByAuthorLoader(),
        },
    };
};
