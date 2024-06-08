const booksTable = require("./booksTable");

/**
 * Fetches the data from the books table
 *
 * @class BooksDataSource
 * @typedef {BooksDataSource}
 */
class BooksDataSource {
    async getBooks() {
        return booksTable;
    }

    async getBookById(id) {
        const book = booksTable.filter((book) => book.bookId === id);
        return book[0];
    }

    async getBooksByAuthorId(id) {
        return booksTable.filter((book) => book.authorId === id);
    }
}

module.exports = BooksDataSource;
