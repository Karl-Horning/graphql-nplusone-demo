import { Sequelize } from "sequelize";
import AuthorModel from "./models/author.js";
import BookModel from "./models/book.js";

const sequelize = new Sequelize({
    dialect: "sqlite",
    storage: "./src/db/dev.db",
    logging: false,
});

const Author = AuthorModel(sequelize);
const Book = BookModel(sequelize);

// Define associations
Author.hasMany(Book, { foreignKey: "authorId" });
Book.belongsTo(Author, { foreignKey: "authorId" });

await sequelize.sync();

export { sequelize, Author, Book };
