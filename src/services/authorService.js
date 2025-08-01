import { Author } from "../db/index.js";

/**
 * Fetches all authors from the database.
 *
 * @returns {Promise<Array<object>>} A promise that resolves to an array of author objects.
 */
const getAllAuthors = () => Author.findAll();

/**
 * Fetches a single author by their ID.
 *
 * @param {number} authorId - The ID of the author to retrieve.
 * @returns {Promise<object|null>} A promise that resolves to the author object if found, or null.
 */
const getAuthorById = (authorId) => {
    // Log to demonstrate number of times called during query resolution
    console.log(`🔍 Fetching author with ID: ${authorId}`);
    return Author.findByPk(authorId);
};

export default { getAllAuthors, getAuthorById };
