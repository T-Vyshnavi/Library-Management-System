// Library Management System Types

export type UserRole = 'admin' | 'librarian' | 'student';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  membershipDate: Date;
  avatar?: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  description?: string;
  coverImage?: string;
  quantity: number;
  availableCopies: number;
  publishedYear?: number;
  publisher?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IssueRecord {
  id: string;
  bookId: string;
  userId: string;
  book?: Book;
  user?: User;
  issueDate: Date;
  dueDate: Date;
  returnDate?: Date;
  status: 'issued' | 'returned' | 'overdue';
  fineAmount: number;
  finePaid: boolean;
}

export interface Fine {
  id: string;
  issueRecordId: string;
  userId: string;
  amount: number;
  reason: string;
  paid: boolean;
  paidDate?: Date;
  createdAt: Date;
}

export interface DashboardStats {
  totalBooks: number;
  totalUsers: number;
  issuedBooks: number;
  overdueBooks: number;
  totalFines: number;
  availableBooks: number;
}

export interface BookCategory {
  id: string;
  name: string;
  count: number;
}

// Fine calculation: $0.50 per day overdue
export const FINE_PER_DAY = 0.5;
export const DEFAULT_LOAN_DAYS = 14;
