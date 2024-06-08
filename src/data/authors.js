/**
 * @typedef {Object} Author
 * @property {number} authorId - The unique identifier for the author.
 * @property {string} name - The name of the author.
 * @property {Date} birthDate - The birth date of the author.
 * @property {Date} deathDate - The death date of the author.
 * @property {string} bio - A brief biography of the author.
 */

/**
 * An array of authors with their details.
 * @type {Author[]}
 */
const authorsTable = [
    {
        authorId: 1,
        name: "Jane Austen",
        birthDate: "1775-12-16",
        deathDate: "1817-07-18",
        bio: "Jane Austen was a Georgian and Regency-era novelist born on 16 December 1775 and died on 18 July 1817. Known for her wit and keen observations, Austen's novels explore the relationships and manners of the English landed gentry in the early 19th century.",
    },
    {
        authorId: 2,
        name: "Charlotte Brontë",
        birthDate: "1816-04-21",
        deathDate: "1855-03-31",
        bio: "Charlotte Brontë was a Victorian novelist born on 21 April 1816 and died on 31 March 1855. She is best known for her novel 'Jane Eyre,' which remains a classic of English literature.",
    },
    {
        authorId: 3,
        name: "Anne Brontë",
        birthDate: "1820-01-17",
        deathDate: "1849-05-28",
        bio: "Anne Brontë was a Victorian novelist born on 17 January 1820 and died on 28 May 1849. She is known for her novels 'Agnes Grey' and 'The Tenant of Wildfell Hall.'",
    },
    {
        authorId: 4,
        name: "Charles Dickens",
        birthDate: "1812-02-07",
        deathDate: "1870-06-09",
        bio: "Charles Dickens was a Victorian novelist born on 7 February 1812 and died on 9 June 1870. Dickens is one of the most celebrated and prolific authors of the 19th century. His novels, known for their vivid characters and social commentary, reflect the realities of Victorian society. Some of his most famous works include 'A Tale of Two Cities,' 'Great Expectations,' and 'A Christmas Carol.'",
    },
    {
        authorId: 5,
        name: "George Eliot",
        birthDate: "1819-11-22",
        deathDate: "1880-12-22",
        bio: "George Eliot (Mary Ann Evans) was a prominent Victorian novelist born on 22 November 1819 and died on 22 December 1880. Her novels often explore complex characters, psychological insight, and societal issues of her time. 'Middlemarch' is considered one of her masterpieces.",
    },
    {
        authorId: 6,
        name: "Thomas Hardy",
        birthDate: "1840-06-02",
        deathDate: "1928-01-11",
        bio: "Thomas Hardy was a Victorian novelist born on 2 June 1840 and died on 11 January 1928. He is known for his novels that explore rural life, social issues, and the complexities of human relationships in Victorian England.",
    },
    {
        authorId: 7,
        name: "Edgar Allan Poe",
        birthDate: "1809-01-19",
        deathDate: "1849-10-07",
        bio: "Edgar Allan Poe was an American writer born on 19 January 1809 and died on 7 October 1849. He is known for his dark and macabre tales. His works often explore themes of madness, death, and the macabre, and he is considered a master of the short story and poetry in the Gothic tradition. 'The Raven' is one of his most famous poems, and 'The Tell-Tale Heart' and 'The Fall of the House of Usher' are among his well-known short stories.",
    },
    {
        authorId: 8,
        name: "Mark Twain",
        birthDate: "1835-11-30",
        deathDate: "1910-04-21",
        bio: "Mark Twain (Samuel Clemens) was an American writer born on 30 November 1835 and died on 21 April 1910. He is known for his humour, social commentary, and iconic works such as 'The Adventures of Tom Sawyer' and 'Adventures of Huckleberry Finn.'",
    },
    {
        authorId: 9,
        name: "Emily Brontë",
        birthDate: "1818-07-30",
        deathDate: "1848-12-19",
        bio: "Emily Brontë was a Victorian novelist born on 30 July 1818 and died on 19 December 1848. She is best known for her only novel, 'Wuthering Heights,' which is considered a classic of English literature.",
    },
    {
        authorId: 10,
        name: "Oscar Wilde",
        birthDate: "1854-10-16",
        deathDate: "1900-11-30",
        bio: "Oscar Wilde was an Irish playwright, poet, and author born on 16 October 1854 and died on 30 November 1900. Wilde is known for his wit, satirical plays, and flamboyant style. 'The Picture of Dorian Gray' is his only novel and remains one of his most famous and enduring works. 'The Importance of Being Earnest' is considered one of the greatest comedies in the English language.",
    },
];

module.exports = authorsTable;
