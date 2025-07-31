import * as services from "../../services/index.js";

/**
 * Constructs the GraphQL context object.
 *
 * @returns {Promise<object>} The context object including services.
 */
export const createContext = async () => {
    return { services };
};
