# 📚 Nelson's Library API

A simple Express.js server for managing a book library with RESTful API endpoints.

## 🚀 Quick Start

### Prerequisites

- Node.js installed on your system
- npm or yarn package manager

### Installation & Running

1. **Install dependencies:**

   ```bash
   npm install express
   ```

2. **Start the server:**

   ```bash
   node server.js
   ```

3. **Server runs on:** `http://localhost:3000`

## 📡 API Endpoints

| Method   | Endpoint            | Description         |
| -------- | ------------------- | ------------------- |
| `GET`    | `/`                 | Welcome message     |
| `GET`    | `/search?book=name` | Search for books    |
| `POST`   | `/books`            | Add a new book      |
| `GET`    | `/books/:id`        | Get book by ID      |
| `PUT`    | `/books/:id`        | Update book details |
| `DELETE` | `/books/:id`        | Delete a book       |

## 🧪 Testing with Postman

### 1. Welcome Message

```
GET http://localhost:3000/
```

### 2. Search Books

```
GET http://localhost:3000/search?book=harry
```

### 3. Add New Book

```json
POST http://localhost:3000/books
Content-Type: application/json

{
  "title": "Book Title",
  "author": "Author Name"
}
```

### 4. Get Book by ID

```
GET http://localhost:3000/books/1
```

### 5. Update Book

```json
PUT http://localhost:3000/books/1
Content-Type: application/json

{
  "title": "New Title",
  "author": "New Author"
}
```

### 6. Delete Book

```
DELETE http://localhost:3000/books/1
```

## 🛠 Features

- RESTful API design
- JSON request/response format
- Error handling for invalid routes
- Input validation
- CRUD operations for book management

## 📋 Example Responses

**Success Response:**

```json
{
  "message": "book added successfully",
  "book": {
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald"
  }
}
```

**Error Response:**

```json
{
  "error": "title and author are required"
}
```

## 🎯 Usage

This API allows you to:

- View all available endpoints at the home route
- Search for books using query parameters
- Add new books to the library
- Retrieve specific book details
- Update existing book information
- Remove books from the library

## 📝 Note

This is a simple demonstration API using in-memory storage. Data will reset when the server restarts.

---
