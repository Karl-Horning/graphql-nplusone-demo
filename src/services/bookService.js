import { Book } from "../db/index.js";

/**
 * Fetches all books from the database.
 *
 * @returns {Promise<Array<object>>} A promise that resolves to an array of book objects.
 */
const getAllBooks = () => Book.findAll();

/**
 * Fetches a single book by its ID.
 *
 * @param {number} bookId - The ID of the book to retrieve.
 * @returns {Promise<object|null>} A promise that resolves to the book object if found, or null.
 */
const getBookById = (bookId) => Book.findByPk(bookId);

/**
 * Fetches all books written by a specific author.
 *
 * @param {number} authorId - The ID of the author whose books to retrieve.
 * @returns {Promise<Array<object>>} A promise that resolves to an array of book objects.
 */
const getBooksByAuthorId = (authorId) => {
    // Log to demonstrate number of times called during query resolution
    console.log(`📚 Fetching books for author ID: ${authorId}`);
    return Book.findAll({ where: { authorId } });
};

export default { getAllBooks, getBookById, getBooksByAuthorId };
