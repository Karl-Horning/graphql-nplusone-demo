const resolvers = {
    Query: {
        /**
         * Get all authors.
         *
         * @param {Object} _ - Unused parent parameter.
         * @param {Object} __ - Unused parameter.
         * @param {Object} context - The context object containing data sources.
         * @param {Object} context.dataSources - The data sources object.
         * @returns {Array} List of authors.
         */
        authors: (_, __, { dataSources }) => dataSources.authorsDb.getAuthors(),

        /**
         * Get an author by ID.
         *
         * @param {Object} _ - Unused parent parameter.
         * @param {Object} params - Parameters object.
         * @param {string} params.id - The ID of the author.
         * @param {Object} context - The context object containing data sources.
         * @param {Object} context.dataSources - The data sources object.
         * @returns {Object} The author with the specified ID.
         */
        author: (_, { id }, { dataSources }) =>
            dataSources.authorsDb.getAuthorById(id),

        /**
         * Get all books.
         *
         * @param {Object} _ - Unused parent parameter.
         * @param {Object} __ - Unused parameter.
         * @param {Object} context - The context object containing data sources.
         * @param {Object} context.dataSources - The data sources object.
         * @returns {Array} List of books.
         */
        books: (_, __, { dataSources }) => dataSources.booksDb.getBooks(),

        /**
         * Get a book by ID.
         *
         * @param {Object} _ - Unused parent parameter.
         * @param {Object} params - Parameters object.
         * @param {string} params.id - The ID of the book.
         * @param {Object} context - The context object containing data sources.
         * @param {Object} context.dataSources - The data sources object.
         * @returns {Object} The book with the specified ID.
         */
        book: (_, { id }, { dataSources }) =>
            dataSources.booksDb.getBookById(id),

        /**
         * Get books by author ID.
         *
         * @param {Object} _ - Unused parent parameter.
         * @param {Object} params - Parameters object.
         * @param {string} params.authorId - The ID of the author.
         * @param {Object} context - The context object containing data sources.
         * @param {Object} context.dataSources - The data sources object.
         * @returns {Array} List of books by the specified author.
         */
        booksByAuthor: (_, { authorId }, { dataSources }) =>
            dataSources.booksDb.getBooksByAuthorId(authorId),

        /**
         * A simple hello world resolver.
         *
         * @returns {string} A hello world message.
         */
        hello: () => "world",
    },

    Author: {
        /**
         * Get books for a specific author.
         *
         * @param {Object} author - The author object.
         * @param {string} author.authorId - The ID of the author.
         * @param {Object} _ - Unused parameter.
         * @param {Object} context - The context object containing data sources.
         * @param {Object} context.dataSources - The data sources object.
         * @returns {Array} List of books by the specified author.
         */
        books: ({ authorId }, _, { dataSources }) =>
            dataSources.booksDb.getBooksByAuthorId(authorId),
    },

    Book: {
        /**
         * Get the author of a specific book.
         *
         * @param {Object} book - The book object.
         * @param {string} book.authorId - The ID of the author.
         * @param {Object} _ - Unused parameter.
         * @param {Object} context - The context object containing data sources.
         * @param {Object} context.dataSources - The data sources object.
         * @returns {Object} The author of the specified book.
         */
        author: ({ authorId }, _, { dataSources }) =>
            dataSources.authorsDb.getAuthorById(authorId),
    },
};

module.exports = resolvers;
