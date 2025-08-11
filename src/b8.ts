class Book {
  constructor(
    public id: string,
    public title: string,
    public author: string,
    public stock: number,
    public status: string = "available"
  ) {}

  toString(): string {
    return `[#${this.id}] ${this.title} — ${this.author} | stock: ${this.stock} | status: ${this.status}`;
  }
}

class Member {
  public lendedBooks: string[] = [];

  constructor(
    public id: string,
    public name: string,
    public contact: string,
    public status: string = "active"
  ) {}
}

class LendedBook {
  constructor(
    public memberId: string,
    public bookId: string,
    public dueDate: Date
  ) {}
}

class Library {
  public books: Book[] = [];
  public members: Member[] = [];

  addBook(book: Book): void {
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

  showBooks(): void {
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
