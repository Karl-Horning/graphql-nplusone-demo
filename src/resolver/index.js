const authorsTable = require("../data/authors");
const booksTable = require("../data/books");

const resolvers = {
    Query: {
        authors: () => authorsTable,
        books: () => booksTable,
        hello: () => "world",
    },
};

module.exports = resolvers;
