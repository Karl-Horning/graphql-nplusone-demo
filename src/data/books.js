/**
 * @typedef {Object} Book
 * @property {number} authorId - The unique identifier of the author.
 * @property {string} title - The title of the book.
 * @property {string} year - The year the book was published.
 * @property {string} notes - Additional notes about the book.
 */

/**
 * An array of books by various authors.
 * @type {Book[]}
 */
const booksTable = [
    {
        authorId: 1,
        title: "Sense and Sensibility",
        year: [1811],
        notes: "",
    },
    {
        authorId: 1,
        title: "Pride and Prejudice",
        year: [1813],
        notes: "",
    },
    {
        authorId: 1,
        title: "Mansfield Park",
        year: [1814],
        notes: "",
    },
    {
        authorId: 1,
        title: "Emma",
        year: [1815],
        notes: "",
    },
    {
        authorId: 1,
        title: "Northanger Abbey",
        year: [1818],
        notes: "Posthumously published",
    },
    {
        authorId: 1,
        title: "Persuasion",
        year: [1818],
        notes: "Posthumously published",
    },
    {
        authorId: 2,
        title: "Jane Eyre",
        year: [1847],
        notes: "",
    },
    {
        authorId: 2,
        title: "Shirley",
        year: [1849],
        notes: "",
    },
    {
        authorId: 2,
        title: "Villette",
        year: [1853],
        notes: "",
    },
    {
        authorId: 3,
        title: "Agnes Grey",
        year: [1847],
        notes: "",
    },
    {
        authorId: 3,
        title: "The Tenant of Wildfell Hall",
        year: [1848],
        notes: "",
    },
    {
        authorId: 4,
        title: "The Pickwick Papers",
        year: [1837],
        notes: "",
    },
    {
        authorId: 4,
        title: "Oliver Twist",
        year: [1837, 1839],
        notes: "",
    },
    {
        authorId: 4,
        title: "Nicholas Nickleby",
        year: [1838, 1839],
        notes: "",
    },
    {
        authorId: 4,
        title: "A Christmas Carol",
        year: [1843],
        notes: "",
    },
    {
        authorId: 4,
        title: "David Copperfield",
        year: [1849, 1850],
        notes: "",
    },
    {
        authorId: 4,
        title: "Bleak House",
        year: [1852, 1853],
        notes: "",
    },
    {
        authorId: 4,
        title: "A Tale of Two Cities",
        year: [1859],
        notes: "",
    },
    {
        authorId: 4,
        title: "Great Expectations",
        year: [1860, 1861],
        notes: "",
    },
    {
        authorId: 5,
        title: "Adam Bede",
        year: [1859],
        notes: "",
    },
    {
        authorId: 5,
        title: "The Mill on the Floss",
        year: [1860],
        notes: "",
    },
    {
        authorId: 5,
        title: "Silas Marner",
        year: [1861],
        notes: "",
    },
    {
        authorId: 5,
        title: "Romola",
        year: [1862, 1863],
        notes: "",
    },
    {
        authorId: 5,
        title: "Felix Holt, the Radical",
        year: [1866],
        notes: "",
    },
    {
        authorId: 5,
        title: "Middlemarch",
        year: [1871, 1872],
        notes: "",
    },
    {
        authorId: 6,
        title: "Desperate Remedies",
        year: [1871],
        notes: "",
    },
    {
        authorId: 6,
        title: "Under the Greenwood Tree",
        year: [1872],
        notes: "",
    },
    {
        authorId: 6,
        title: "A Pair of Blue Eyes",
        year: [1873],
        notes: "",
    },
    {
        authorId: 6,
        title: "Far from the Madding Crowd",
        year: [1874],
        notes: "",
    },
    {
        authorId: 6,
        title: "The Return of the Native",
        year: [1878],
        notes: "",
    },
    {
        authorId: 6,
        title: "Tess of the d'Urbervilles",
        year: [1891],
        notes: "",
    },
    {
        authorId: 6,
        title: "Jude the Obscure",
        year: [1895],
        notes: "",
    },
    {
        authorId: 7,
        title: "The Tell-Tale Heart",
        year: [1843],
        notes: "",
    },
    {
        authorId: 7,
        title: "The Fall of the House of Usher",
        year: [1839],
        notes: "",
    },
    {
        authorId: 7,
        title: "The Murders in the Rue Morgue",
        year: [1841],
        notes: "",
    },
    {
        authorId: 7,
        title: "The Masque of the Red Death",
        year: [1842],
        notes: "",
    },
    {
        authorId: 7,
        title: "The Pit and the Pendulum",
        year: [1842],
        notes: "",
    },
    {
        authorId: 7,
        title: "The Raven",
        year: [1845],
        notes: "",
    },
    {
        authorId: 7,
        title: "The Cask of Amontillado",
        year: [1846],
        notes: "",
    },
    {
        authorId: 7,
        title: "Annabel Lee",
        year: [1849],
        notes: "",
    },
    {
        authorId: 8,
        title: "The Celebrated Jumping Frog of Calaveras County",
        year: [1865],
        notes: "",
    },
    {
        authorId: 8,
        title: "The Innocents Abroad",
        year: [1869],
        notes: "",
    },
    {
        authorId: 8,
        title: "The Adventures of Tom Sawyer",
        year: [1876],
        notes: "",
    },
    {
        authorId: 8,
        title: "The Prince and the Pauper",
        year: [1881],
        notes: "",
    },
    {
        authorId: 8,
        title: "Adventures of Huckleberry Finn",
        year: [1884],
        notes: "",
    },
    {
        authorId: 8,
        title: "A Connecticut Yankee in King Arthur's Court",
        year: [1889],
        notes: "",
    },
    {
        authorId: 9,
        title: "Wuthering Heights",
        year: [1847],
        notes: "",
    },
    {
        authorId: 10,
        title: "The Picture of Dorian Gray",
        year: [1890],
        notes: "",
    },
    {
        authorId: 10,
        title: "The Happy Prince and Other Tales",
        year: [1888],
        notes: "",
    },
    {
        authorId: 10,
        title: "De Profundis",
        year: [1905],
        notes: "",
    },
    {
        authorId: 10,
        title: "The Importance of Being Earnest",
        year: [1895],
        notes: "",
    },
    {
        authorId: 10,
        title: "Salomé",
        year: [1893],
        notes: "Published in 1893, performed in 1896",
    },
];

module.exports = booksTable;
