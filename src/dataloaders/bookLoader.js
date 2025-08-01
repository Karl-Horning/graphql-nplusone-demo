import DataLoader from "dataloader";
import { Book } from "../db/index.js";

/**
 * Creates a DataLoader that batches and caches books by author ID.
 */
export const createBooksByAuthorLoader = () =>
    new DataLoader(async (keys) => {
        const books = await Book.findAll({ where: { authorId: keys } });
        const map = new Map();
        for (const key of keys) map.set(key, []);
        for (const book of books) {
            map.get(book.authorId).push(book);
        }
        return keys.map((key) => map.get(key));
    });
