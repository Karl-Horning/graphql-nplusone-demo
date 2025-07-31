import { DataTypes } from "sequelize";

/**
 * @param {import('sequelize').Sequelize} sequelize
 */
const AuthorModel = (sequelize) =>
    sequelize.define("Author", {
        authorId: {
            type: DataTypes.INTEGER,
            primaryKey: true,
        },
        name: DataTypes.STRING,
        birthDate: DataTypes.DATE,
        deathDate: DataTypes.DATE,
        bio: DataTypes.TEXT,
    });

export default AuthorModel;
