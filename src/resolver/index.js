const resolvers = {
    Query: {
        authors: (_, __, { dataSources }) => dataSources.authorsDb.getAuthors(),
        books: (_, __, { dataSources }) => dataSources.booksDb.getBooks(),
        hello: () => "world",
    },
};

module.exports = resolvers;
