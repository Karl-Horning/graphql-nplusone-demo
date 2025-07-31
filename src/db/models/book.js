import { DataTypes } from "sequelize";

/**
 * @param {import('sequelize').Sequelize} sequelize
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
