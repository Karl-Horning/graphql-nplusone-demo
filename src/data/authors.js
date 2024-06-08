const authorsTable = require("./authorsTable");

/**
 * Fetches the data from the authors table
 *
 * @class AuthorsDataSource
 * @typedef {AuthorsDataSource}
 */
class AuthorsDataSource {
    async getAuthors() {
        return authorsTable;
    }

    async getAuthorById(id) {
        const author = authorsTable.filter((author) => author.authorId === id);
        return author[0];
    }
}

module.exports = AuthorsDataSource;
