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
}

module.exports = BooksDataSource;
