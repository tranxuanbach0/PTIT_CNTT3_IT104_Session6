"use strict";
class Book {
    constructor(id, title, author, stock, status = "available") {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
    getId() { return this.id; }
    getTitle() { return this.title; }
    getAuthor() { return this.author; }
    getStock() { return this.stock; }
    getStatus() { return this.status; }
    setStock(n) { this.stock = Math.max(0, n); }
    setStatus(s) { this.status = s; }
    toString() {
        return `[${this.id}] ${this.title} — ${this.author} | stock=${this.stock} | status=${this.status}`;
    }
}
class Member {
    constructor(id, name, contact, status = "active") {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.status = status;
        this.lendedBooks = [];
    }
    getId() { return this.id; }
    getName() { return this.name; }
    getContact() { return this.contact; }
    getStatus() { return this.status; }
    getLendedBooks() { return [...this.lendedBooks]; }
    addLendedBook(bookId) { this.lendedBooks.push(bookId); }
    removeLendedBook(bookId) { this.lendedBooks = this.lendedBooks.filter(b => b !== bookId); }
    setStatus(s) { this.status = s; }
    toString() {
        return `[${this.id}] ${this.name} | ${this.contact} | status=${this.status} | lended=${this.lendedBooks.length}`;
    }
}
class LendedBook {
    constructor(memberId, bookId, dueDate) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
}
class Library {
    constructor() {
        this.books = [];
        this.members = [];
    }
    addBook(book) {
        const existed = this.books.find(b => b.getId() === book.getId());
        if (existed) {
            existed.setStock(existed.getStock() + book.getStock());
            return;
        }
        this.books.push(book);
    }
    showBooks() {
        console.log("=== BOOKS ===");
        if (this.books.length === 0) {
            console.log("(empty)");
            return;
        }
        this.books.forEach((b, i) => console.log(`${i + 1}. ${b.toString()}`));
    }
}
/* ===== Demo ===== */
const lib = new Library();
const b1 = new Book("B001", "Clean Code", "Robert C. Martin", 3, "available");
const b2 = new Book("B002", "You Don't Know JS", "Kyle Simpson", 5, "available");
const b3 = new Book("B003", "Design Patterns", "GoF", 2, "available");
lib.addBook(b1);
lib.addBook(b2);
lib.addBook(b3);
lib.addBook(new Book("B002", "You Don't Know JS", "Kyle Simpson", 1, "available")); // gộp stock
lib.showBooks();
