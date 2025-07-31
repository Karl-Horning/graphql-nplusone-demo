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
const getAuthorById = (authorId) => Author.findByPk(authorId);

export default { getAllAuthors, getAuthorById };
