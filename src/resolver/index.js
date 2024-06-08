const resolvers = {
    Query: {
        authors: (_, __, { dataSources }) => dataSources.authorsDb.getAuthors(),
        author: (_, { id }, { dataSources }) =>
            dataSources.authorsDb.getAuthorById(id),
        books: (_, __, { dataSources }) => dataSources.booksDb.getBooks(),
        book: (_, { id }, { dataSources }) =>
            dataSources.booksDb.getBookById(id),
        hello: () => "world",
    },
};

module.exports = resolvers;
