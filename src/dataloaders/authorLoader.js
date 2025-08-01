import DataLoader from "dataloader";
import { Author } from "../db/index.js";

/**
 * Creates a DataLoader that batches and caches authors by ID.
 */
export const createAuthorLoader = () =>
    new DataLoader(async (keys) => {
        const authors = await Author.findAll({ where: { authorId: keys } });
        const map = new Map(authors.map((a) => [a.authorId, a]));
        return keys.map((key) => map.get(key));
    });
