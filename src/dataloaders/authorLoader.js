import DataLoader from "dataloader";
import { Author } from "../db/index.js";

/**
 * Creates a DataLoader that batches and caches authors by ID.
 *
 * Instead of fetching each author individually (which can lead to the N+1 problem),
 * this loader batches multiple requests into a single database query.
 */
export const createAuthorLoader = () =>
    new DataLoader(async (keys) => {
        // Log to demonstrate a single batched query
        console.log(`📦 Batching author fetch for IDs: ${keys.join(", ")}`);

        // Fetch all authors whose IDs are in the batch
        const authors = await Author.findAll({ where: { authorId: keys } });

        // Create a map for fast lookup
        const map = new Map(authors.map((a) => [a.authorId, a]));

        // Return results in the same order as the incoming keys
        return keys.map((key) => map.get(key));
    });
