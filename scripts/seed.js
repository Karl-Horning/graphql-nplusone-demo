import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { sequelize, Author, Book } from "../src/db/index.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function seed() {
    try {
        // Sync models (drops existing tables and recreates them)
        await sequelize.sync({ force: true });

        // Load JSON data
        const authorsData = JSON.parse(
            await fs.readFile(
                path.join(__dirname, "../src/data/authors.json"),
                "utf-8"
            )
        );
        const booksData = JSON.parse(
            await fs.readFile(
                path.join(__dirname, "../src/data/books.json"),
                "utf-8"
            )
        );

        // Insert authors
        await Author.bulkCreate(authorsData);

        // Insert books
        await Book.bulkCreate(booksData);

        console.log("✅ Database seeded successfully.");
        await sequelize.close();
    } catch (err) {
        console.error("❌ Error seeding database:", err);
        process.exit(1);
    }
}

seed();
