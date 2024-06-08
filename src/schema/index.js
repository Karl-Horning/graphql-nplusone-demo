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
    }

    type Book {
        """
        The ID of the book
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
        Returns world
        """
        hello: String
    }
`;

module.exports = typeDefs;
