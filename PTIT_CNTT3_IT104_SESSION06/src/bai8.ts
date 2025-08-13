type BookStatus = "available" | "lended" | "lost" | "reserved";
type MemberStatus = "active" | "blocked";

class Book {
  private id: string;
  private title: string;
  private author: string;
  private stock: number;
  private status: BookStatus;

  constructor(id: string, title: string, author: string, stock: number, status: BookStatus = "available") {
    this.id = id;
    this.title = title;
    this.author = author;
    this.stock = stock;
    this.status = status;
  }

  public getId() { return this.id; }
  public getTitle() { return this.title; }
  public getAuthor() { return this.author; }
  public getStock() { return this.stock; }
  public getStatus() { return this.status; }

  public setStock(n: number) { this.stock = Math.max(0, n); }
  public setStatus(s: BookStatus) { this.status = s; }

  public toString(): string {
    return `[${this.id}] ${this.title} — ${this.author} | stock=${this.stock} | status=${this.status}`;
  }
}

class Member {
  private id: string;
  private name: string;
  private contact: string;
  private lendedBooks: string[]; // lưu bookId
  private status: MemberStatus;

  constructor(id: string, name: string, contact: string, status: MemberStatus = "active") {
    this.id = id;
    this.name = name;
    this.contact = contact;
    this.status = status;
    this.lendedBooks = [];
  }

  public getId() { return this.id; }
  public getName() { return this.name; }
  public getContact() { return this.contact; }
  public getStatus() { return this.status; }
  public getLendedBooks() { return [...this.lendedBooks]; }

  public addLendedBook(bookId: string) { this.lendedBooks.push(bookId); }
  public removeLendedBook(bookId: string) { this.lendedBooks = this.lendedBooks.filter(b => b !== bookId); }
  public setStatus(s: MemberStatus) { this.status = s; }

  public toString(): string {
    return `[${this.id}] ${this.name} | ${this.contact} | status=${this.status} | lended=${this.lendedBooks.length}`;
  }
}

class LendedBook {
  public memberId: string;
  public bookId: string;
  public dueDate: Date;
  constructor(memberId: string, bookId: string, dueDate: Date) {
    this.memberId = memberId;
    this.bookId = bookId;
    this.dueDate = dueDate;
  }
}

class Library {
  public books: Book[] = [];
  public members: Member[] = [];

  public addBook(book: Book): void {
    const existed = this.books.find(b => b.getId() === book.getId());
    if (existed) {
      existed.setStock(existed.getStock() + book.getStock());
      return;
    }
    this.books.push(book);
  }

  public showBooks(): void {
    console.log("=== BOOKS ===");
    if (this.books.length === 0) { console.log("(empty)"); return; }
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
