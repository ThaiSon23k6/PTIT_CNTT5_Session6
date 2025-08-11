"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Book {
    id;
    title;
    author;
    stock;
    status;
    constructor(id, title, author, stock, status = "available") {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
    toString() {
        return `[#${this.id}] ${this.title} — ${this.author} | stock: ${this.stock} | status: ${this.status}`;
    }
}
class Member {
    id;
    name;
    contact;
    status;
    lendedBooks = [];
    constructor(id, name, contact, status = "active") {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.status = status;
    }
}
class LendedBook {
    memberId;
    bookId;
    dueDate;
    constructor(memberId, bookId, dueDate) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
}
class Library {
    books = [];
    members = [];
    addBook(book) {
        const existing = this.books.find(b => b.id === book.id);
        if (existing) {
            existing.stock += book.stock;
            if (existing.stock > 0 && existing.status === "lost") {
                existing.status = "available";
            }
            return;
        }
        this.books.push(book);
    }
    showBooks() {
        if (this.books.length === 0) {
            console.log("Thư viện chưa có sách nào.");
            return;
        }
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach((b, idx) => {
            console.log(`${idx + 1}. ${b.toString()}`);
        });
    }
}
const lib = new Library();
const book1 = new Book("B001", "Clean Code", "Robert C. Martin", 3, "available");
const book2 = new Book("B002", "You Don't Know JS", "Kyle Simpson", 5, "available");
const book3 = new Book("B003", "Design Patterns", "GoF", 2, "available");
lib.addBook(book1);
lib.addBook(book2);
lib.addBook(book3);
lib.addBook(new Book("B002", "You Don't Know JS", "Kyle Simpson", 2, "available"));
lib.showBooks();
