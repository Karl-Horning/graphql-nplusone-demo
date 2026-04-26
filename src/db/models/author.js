import { DataTypes } from "sequelize";

/**
 * Defines the Author model.
 *
 * @param {import('sequelize').Sequelize} sequelize - The Sequelize instance.
 * @return {import('sequelize').ModelStatic} The Author model.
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
