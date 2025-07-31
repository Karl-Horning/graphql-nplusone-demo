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
        birthDate: String

        """
        The death date of the author
        """
        deathDate: String

        """
        The biography of the author
        """
        bio: String

        """
        The books written by the author
        """
        books: [Book!]!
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
        year: Int!

        """
        The profile of the author that wrote the book
        """
        author: Author!
    }

    type Query {
        """Fetches all authors in the database"""
        authors: [Author!]!

        """Retrieves an author by their ID"""
        author(authorId: Int!): Author

        """Fetches all books in the database"""
        books: [Book!]!

        """Retrieves a book by its ID"""
        book(bookId: Int!): Book
    }
`;

export default typeDefs;
