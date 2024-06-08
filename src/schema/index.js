const typeDefs = `#graphql
    type Author {
        """
        The ID of the author
        """
        authorId: Int!

        """
        The name of the author
        """
        name: String!

        """
        The birth date of the author
        """
        birthDate: String!

        """
        The death date of the author
        """
        deathDate: String!

        """
        The biography of the author
        """
        bio: String!

        """
        The books written by the author
        """
        books: [Book]
    }

    type Book {
        """
        The ID of the book
        """
        bookId: Int!

        """
        The ID of the author
        """
        authorId: Int!

        """
        The title of the book
        """
        title: String!

        """
        The year or years the book was published
        """
        year: [Int!]!

        """
        The profile of the author that wrote the book
        """
        author: Author!
    }

    type Query {
        """
        Returns all authors
        """
        authors: [Author]

        """
        Returns an author based on their ID
        """
        author(id: Int!): Author

        """
        Returns all books
        """
        books: [Book]

        """
        Returns a book based on its ID
        """
        book(id: Int!): Book

        """
        Returns all books written by an author based on the author's ID
        """
        booksByAuthor(authorId: Int!): [Book]

        """
        Returns world
        """
        hello: String
    }
`;

module.exports = typeDefs;
