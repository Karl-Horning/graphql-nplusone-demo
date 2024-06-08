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
}

module.exports = AuthorsDataSource;
