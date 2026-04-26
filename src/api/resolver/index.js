const resolvers = {
    Query: {
        /**
         * Get all authors.
         *
         * @param {object} _ - Unused parent parameter.
         * @param {object} __ - Unused argument.
         * @param {object} context - Context object containing services.
         * @param {object} context.services - The services object.
         * @return {Promise<Array<object>>} List of authors.
         */
        authors: (_, __, { services: { authorService } }) =>
            authorService.getAllAuthors(),

        /**
         * Get an author by ID.
         *
         * @param {object} _ - Unused parent parameter.
         * @param {object} args - Arguments object.
         * @param {number} args.authorId - The ID of the author.
         * @param {object} context - Context object containing services.
         * @param {object} context.services - The services object.
         * @return {Promise<object|null>} The author with the specified ID, or null.
         */
        author: (_, { authorId }, { services: { authorService } }) =>
            authorService.getAuthorById(authorId),

        /**
         * Get all books.
         *
         * @param {object} _ - Unused parent parameter.
         * @param {object} __ - Unused argument.
         * @param {object} context - Context object containing services.
         * @param {object} context.services - The services object.
         * @return {Promise<Array<object>>} List of books.
         */
        books: (_, __, { services: { bookService } }) =>
            bookService.getAllBooks(),

        /**
         * Get a book by ID.
         *
         * @param {object} _ - Unused parent parameter.
         * @param {object} args - Arguments object.
         * @param {number} args.bookId - The ID of the book.
         * @param {object} context - Context object containing services.
         * @param {object} context.services - The services object.
         * @return {Promise<object|null>} The book with the specified ID, or null.
         */
        book: (_, { bookId }, { services: { bookService } }) =>
            bookService.getBookById(bookId),
    },

    Author: {
        /**
         * Get books for a specific author.
         *
         * @param {object} author - The author object.
         * @param {number} author.authorId - The ID of the author.
         * @param {object} _ - Unused argument.
         * @param {object} context - Context object containing services.
         * @param {object} context.services - The services object.
         * @return {Promise<Array<object>>} List of books by the specified author.
         */
        books: ({ authorId }, _, { services: { bookService } }) =>
            bookService.getBooksByAuthorId(authorId),

        /**
         * Gets books for a specific author using DataLoader batching.
         *
         * @param {object} author - The author object.
         * @param {number} author.authorId - The ID of the author.
         * @param {object} _ - Unused argument.
         * @param {object} context - Context object containing DataLoaders.
         * @return {Promise<Array<object>>} List of books by the specified author.
         */
        booksDataloader: ({ authorId }, _, context) =>
            context.loaders.booksByAuthorId.load(authorId),
    },

    Book: {
        /**
         * Get the author of a specific book.
         *
         * @param {object} book - The book object.
         * @param {number} book.authorId - The ID of the author.
         * @param {object} _ - Unused argument.
         * @param {object} context - Context object containing services.
         * @param {object} context.services - The services object.
         * @return {Promise<object|null>} The author of the specified book, or null.
         */
        author: ({ authorId }, _, { services: { authorService } }) =>
            authorService.getAuthorById(authorId),

        /**
         * Gets the author of a specific book using DataLoader batching.
         *
         * @param {object} book - The book object.
         * @param {number} book.authorId - The ID of the author.
         * @param {object} _ - Unused argument.
         * @param {object} context - Context object containing DataLoaders.
         * @return {Promise<object|null>} The author of the specified book, or null.
         */
        authorDataloader: ({ authorId }, _, context) =>
            context.loaders.authorById.load(authorId),
    },
};

export default resolvers;
