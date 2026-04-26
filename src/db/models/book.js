import { DataTypes } from "sequelize";

/**
 * Defines the Book model.
 *
 * @param {import('sequelize').Sequelize} sequelize - The Sequelize instance.
 * @return {import('sequelize').ModelStatic} The Book model.
 */
const BookModel = (sequelize) =>
    sequelize.define("Book", {
        bookId: {
            type: DataTypes.INTEGER,
            primaryKey: true,
        },
        authorId: DataTypes.INTEGER,
        title: DataTypes.STRING,
        year: DataTypes.INTEGER,
        notes: DataTypes.TEXT,
    });

export default BookModel;
