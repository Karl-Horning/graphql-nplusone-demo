import * as services from "../../services/index.js";
import * as loaders from "../../dataloaders/index.js";

const { createAuthorLoader, createBooksByAuthorLoader } = loaders;

/**
 * Constructs the GraphQL context object.
 *
 * @returns {Promise<object>} The context object including services and DataLoaders.
 */
export const createContext = async () => {
    return {
        services,
        loaders: {
            authorById: createAuthorLoader(),
            booksByAuthorId: createBooksByAuthorLoader(),
        },
    };
};
