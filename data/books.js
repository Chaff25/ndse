const books = [];
const initialBooks = [
    {
        id: '1',
        title: 'Война и мир',
        description: 'Роман-эпопея о жизни русского общества в эпоху Наполеоновских войн',
        authors: 'Лев Толстой',
        favorite: true,
        fileCover: 'cover1.jpg',
        fileName: 'voyna-i-mir.pdf',
        fileBook: 'uploads/1678901234567-voyna-i-mir.pdf'
    },
    {
        id: '2',
        title: 'Преступление и наказание',
        description: 'Социально-психологический роман о студенте Раскольникове',
        authors: 'Фёдор Достоевский',
        favorite: false,
        fileCover: 'cover2.jpg',
        fileName: 'prestuplenie-i-nakazanie.pdf',
        fileBook: 'uploads/1678901234568-prestuplenie.pdf'
    }
];

if (books.length === 0) {
    books.push(...initialBooks);
}

module.exports = books;