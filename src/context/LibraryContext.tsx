import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Book, IssueRecord, User, DashboardStats, FINE_PER_DAY, DEFAULT_LOAN_DAYS } from '@/types/library';

interface LibraryContextType {
  books: Book[];
  issueRecords: IssueRecord[];
  users: User[];
  addBook: (book: Omit<Book, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateBook: (id: string, book: Partial<Book>) => void;
  deleteBook: (id: string) => void;
  issueBook: (bookId: string, userId: string) => boolean;
  returnBook: (issueRecordId: string) => number;
  getStats: () => DashboardStats;
  getUserIssueRecords: (userId: string) => IssueRecord[];
  searchBooks: (query: string, category?: string) => Book[];
}

const LibraryContext = createContext<LibraryContextType | undefined>(undefined);

// Mock data for demo
const initialBooks: Book[] = [
  {
    id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    isbn: '978-0-7432-7356-5',
    category: 'Fiction',
    description: 'A story of decadence and excess, Gatsby explores the American Dream.',
    quantity: 5,
    availableCopies: 3,
    publishedYear: 1925,
    publisher: 'Scribner',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    isbn: '978-0-06-112008-4',
    category: 'Fiction',
    description: 'The unforgettable novel of a childhood in a sleepy Southern town.',
    quantity: 4,
    availableCopies: 2,
    publishedYear: 1960,
    publisher: 'J. B. Lippincott & Co.',
    createdAt: new Date('2024-01-02'),
    updatedAt: new Date('2024-01-02'),
  },
  {
    id: '3',
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen',
    isbn: '978-0-262-03384-8',
    category: 'Computer Science',
    description: 'The most comprehensive textbook on algorithms available.',
    quantity: 8,
    availableCopies: 5,
    publishedYear: 2009,
    publisher: 'MIT Press',
    createdAt: new Date('2024-01-03'),
    updatedAt: new Date('2024-01-03'),
  },
  {
    id: '4',
    title: 'Clean Code',
    author: 'Robert C. Martin',
    isbn: '978-0-13-235088-4',
    category: 'Computer Science',
    description: 'A Handbook of Agile Software Craftsmanship.',
    quantity: 6,
    availableCopies: 4,
    publishedYear: 2008,
    publisher: 'Prentice Hall',
    createdAt: new Date('2024-01-04'),
    updatedAt: new Date('2024-01-04'),
  },
  {
    id: '5',
    title: 'A Brief History of Time',
    author: 'Stephen Hawking',
    isbn: '978-0-553-38016-3',
    category: 'Science',
    description: 'From the Big Bang to black holes, Hawking explains the universe.',
    quantity: 3,
    availableCopies: 1,
    publishedYear: 1988,
    publisher: 'Bantam Dell',
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05'),
  },
  {
    id: '6',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    isbn: '978-0-14-143951-8',
    category: 'Fiction',
    description: 'A romantic novel of manners in early 19th-century England.',
    quantity: 4,
    availableCopies: 4,
    publishedYear: 1813,
    publisher: 'T. Egerton',
    createdAt: new Date('2024-01-06'),
    updatedAt: new Date('2024-01-06'),
  },
];

const initialIssueRecords: IssueRecord[] = [
  {
    id: '1',
    bookId: '1',
    userId: '3',
    issueDate: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
    dueDate: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
    status: 'overdue',
    fineAmount: 3,
    finePaid: false,
  },
  {
    id: '2',
    bookId: '3',
    userId: '3',
    issueDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    dueDate: new Date(Date.now() + 9 * 24 * 60 * 60 * 1000),
    status: 'issued',
    fineAmount: 0,
    finePaid: false,
  },
];

const initialUsers: User[] = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@library.com',
    role: 'admin',
    membershipDate: new Date('2023-01-01'),
  },
  {
    id: '2',
    name: 'Jane Librarian',
    email: 'librarian@library.com',
    role: 'librarian',
    membershipDate: new Date('2023-03-15'),
  },
  {
    id: '3',
    name: 'John Student',
    email: 'student@library.com',
    role: 'student',
    membershipDate: new Date('2024-01-10'),
  },
];

export function LibraryProvider({ children }: { children: ReactNode }) {
  const [books, setBooks] = useState<Book[]>(initialBooks);
  const [issueRecords, setIssueRecords] = useState<IssueRecord[]>(initialIssueRecords);
  const [users] = useState<User[]>(initialUsers);

  const addBook = (book: Omit<Book, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newBook: Book = {
      ...book,
      id: String(Date.now()),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setBooks(prev => [...prev, newBook]);
  };

  const updateBook = (id: string, bookUpdate: Partial<Book>) => {
    setBooks(prev => prev.map(book => 
      book.id === id 
        ? { ...book, ...bookUpdate, updatedAt: new Date() }
        : book
    ));
  };

  const deleteBook = (id: string) => {
    setBooks(prev => prev.filter(book => book.id !== id));
  };

  const issueBook = (bookId: string, userId: string): boolean => {
    const book = books.find(b => b.id === bookId);
    if (!book || book.availableCopies <= 0) return false;

    const newRecord: IssueRecord = {
      id: String(Date.now()),
      bookId,
      userId,
      issueDate: new Date(),
      dueDate: new Date(Date.now() + DEFAULT_LOAN_DAYS * 24 * 60 * 60 * 1000),
      status: 'issued',
      fineAmount: 0,
      finePaid: false,
    };

    setIssueRecords(prev => [...prev, newRecord]);
    updateBook(bookId, { availableCopies: book.availableCopies - 1 });
    return true;
  };

  const returnBook = (issueRecordId: string): number => {
    const record = issueRecords.find(r => r.id === issueRecordId);
    if (!record || record.status === 'returned') return 0;

    const now = new Date();
    let fineAmount = 0;

    if (now > record.dueDate) {
      const daysOverdue = Math.ceil(
        (now.getTime() - record.dueDate.getTime()) / (24 * 60 * 60 * 1000)
      );
      fineAmount = daysOverdue * FINE_PER_DAY;
    }

    setIssueRecords(prev => prev.map(r =>
      r.id === issueRecordId
        ? { ...r, status: 'returned', returnDate: now, fineAmount }
        : r
    ));

    const book = books.find(b => b.id === record.bookId);
    if (book) {
      updateBook(record.bookId, { availableCopies: book.availableCopies + 1 });
    }

    return fineAmount;
  };

  const getStats = (): DashboardStats => {
    const issuedBooks = issueRecords.filter(r => r.status !== 'returned').length;
    const overdueBooks = issueRecords.filter(r => r.status === 'overdue').length;
    const totalFines = issueRecords
      .filter(r => r.fineAmount > 0 && !r.finePaid)
      .reduce((sum, r) => sum + r.fineAmount, 0);
    const availableBooks = books.reduce((sum, b) => sum + b.availableCopies, 0);

    return {
      totalBooks: books.reduce((sum, b) => sum + b.quantity, 0),
      totalUsers: users.filter(u => u.role === 'student').length,
      issuedBooks,
      overdueBooks,
      totalFines,
      availableBooks,
    };
  };

  const getUserIssueRecords = (userId: string): IssueRecord[] => {
    return issueRecords
      .filter(r => r.userId === userId)
      .map(r => ({
        ...r,
        book: books.find(b => b.id === r.bookId),
      }));
  };

  const searchBooks = (query: string, category?: string): Book[] => {
    let filtered = books;
    
    if (query) {
      const lowerQuery = query.toLowerCase();
      filtered = filtered.filter(book =>
        book.title.toLowerCase().includes(lowerQuery) ||
        book.author.toLowerCase().includes(lowerQuery) ||
        book.isbn.includes(query)
      );
    }
    
    if (category && category !== 'all') {
      filtered = filtered.filter(book => book.category === category);
    }
    
    return filtered;
  };

  return (
    <LibraryContext.Provider value={{
      books,
      issueRecords,
      users,
      addBook,
      updateBook,
      deleteBook,
      issueBook,
      returnBook,
      getStats,
      getUserIssueRecords,
      searchBooks,
    }}>
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  const context = useContext(LibraryContext);
  if (context === undefined) {
    throw new Error('useLibrary must be used within a LibraryProvider');
  }
  return context;
}
