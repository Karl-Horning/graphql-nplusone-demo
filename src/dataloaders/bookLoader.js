import DataLoader from "dataloader";
import { Book } from "../db/index.js";

/**
 * Creates a DataLoader that batches and caches books by author ID.
 *
 * This avoids executing one query per author by batching book lookups
 * into a single query and then mapping the results correctly.
 */
export const createBooksByAuthorLoader = () =>
    new DataLoader(async (keys) => {
        // Log to demonstrate a single batched query
        console.log(
            `📦 Batching book fetch for author IDs: ${keys.join(", ")}`
        );

        // Fetch all books whose authorId is in the batch
        const books = await Book.findAll({ where: { authorId: keys } });

        // Initialise a map of authorId -> books[]
        const map = new Map();
        for (const key of keys) map.set(key, []);

        // Group books under their respective authorId
        for (const book of books) {
            map.get(book.authorId).push(book);
        }

        // Return the array of books for each authorId, in the correct order
        return keys.map((key) => map.get(key));
    });
