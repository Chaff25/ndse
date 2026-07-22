# Библиотека - MongoDB CRUD Operations

## Запросы для MongoDB

### 1. Вставка данных

Вставка одной книги:

db.books.insertOne({
    title: "Война и мир",
    description: "Роман-эпопея о жизни русского общества в эпоху Наполеоновских войн",
    authors: "Лев Толстой"
})

Вставка нескольких книг:

db.books.insertMany([
    {
        title: "Преступление и наказание",
        description: "Социально-психологический роман о студенте Раскольникове",
        authors: "Фёдор Достоевский"
    },
    {
        title: "Мастер и Маргарита",
        description: "Роман о дьяволе, посетившем Москву в 1930-х годах",
        authors: "Михаил Булгаков"
    }
])

### 2. Поиск по полю title

Поиск книги по точному совпадению заголовка:
db.books.find({ title: "Война и мир" })

Поиск с частичным совпадением (регулярное выражение):
db.books.find({ title: { $regex: "Война", $options: "i" } })

Поиск всех книг с выводом только полей title и authors:
db.books.find({}, { title: 1, authors: 1, _id: 0 })

### 3. Редактирование по _id

Обновление полей description и authors по _id:
db.books.updateOne(
    { _id: ObjectId("65f2a1b3c4d5e6f7a8b9c0d1") },
    { 
        $set: { 
            description: "Новое описание романа-эпопеи о войне 1812 года",
            authors: "Лев Николаевич Толстой" 
        } 
    }
)

Обновление с проверкой существования:
db.books.updateOne(
    { _id: ObjectId("65f2a1b3c4d5e6f7a8b9c0d1") },
    { 
        $set: { 
            description: "Обновленное описание книги",
            authors: "Автор" 
        } 
    },
    { upsert: false }
)

Поиск книг по автору:
db.books.find({ authors: "Лев Толстой" })

Получить все книги с сортировкой по названию:
db.books.find().sort({ title: 1 })

Обновить несколько документов:
db.books.updateMany(
    { authors: "Лев Толстой" },
    { $set: { genre: "Роман" } }
)

Удалить книгу по _id:
db.books.deleteOne({ _id: ObjectId("65f2a1b3c4d5e6f7a8b9c0d1") })

Структура документа коллекции books
{
  title: "string",
  description: "string",
  authors: "string"
}