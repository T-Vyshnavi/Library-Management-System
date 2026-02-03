import { useAuth } from '@/context/AuthContext';
import { useLibrary } from '@/context/LibraryContext';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { IssueTable } from '@/components/issues/IssueTable';
import { BookCard } from '@/components/books/BookCard';
import { 
  BookOpen, 
  Users, 
  BookCopy, 
  AlertTriangle, 
  DollarSign,
  TrendingUp 
} from 'lucide-react';
import { toast } from 'sonner';

export default function Dashboard() {
  const { user } = useAuth();
  const { getStats, getUserIssueRecords, books, returnBook } = useLibrary();
  const stats = getStats();

  const handleReturn = (recordId: string) => {
    const fine = returnBook(recordId);
    if (fine > 0) {
      toast.warning(`Book returned. Fine: $${fine.toFixed(2)}`);
    } else {
      toast.success('Book returned successfully!');
    }
  };

  // Admin/Librarian Dashboard
  if (user?.role === 'admin' || user?.role === 'librarian') {
    return (
      <DashboardLayout>
        <div className="space-y-8">
          {/* Header */}
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground">
              Welcome back, {user.name.split(' ')[0]}!
            </h1>
            <p className="text-muted-foreground mt-1">
              Here's what's happening in your library today.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCard
              title="Total Books"
              value={stats.totalBooks}
              icon={BookOpen}
              description={`${stats.availableBooks} available`}
              variant="primary"
            />
            <StatsCard
              title="Registered Users"
              value={stats.totalUsers}
              icon={Users}
              variant="default"
            />
            <StatsCard
              title="Books Issued"
              value={stats.issuedBooks}
              icon={BookCopy}
              variant="default"
            />
            <StatsCard
              title="Overdue Books"
              value={stats.overdueBooks}
              icon={AlertTriangle}
              variant={stats.overdueBooks > 0 ? 'destructive' : 'default'}
            />
          </div>

          {/* Fines Overview */}
          {stats.totalFines > 0 && (
            <div className="p-4 rounded-lg bg-warning/10 border border-warning/20">
              <div className="flex items-center gap-3">
                <DollarSign className="h-5 w-5 text-warning" />
                <p className="font-medium">
                  Outstanding Fines: <span className="text-warning">${stats.totalFines.toFixed(2)}</span>
                </p>
              </div>
            </div>
          )}

          {/* Recent Books */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl font-semibold">Recently Added Books</h2>
              <a href="/books" className="text-sm text-primary hover:underline">View All →</a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {books.slice(0, 4).map((book) => (
                <BookCard key={book.id} book={book} showActions={false} />
              ))}
            </div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  // Student Dashboard
  const userRecords = getUserIssueRecords(user?.id || '');
  const activeRecords = userRecords.filter(r => r.status !== 'returned');
  const overdueRecords = userRecords.filter(r => r.status === 'overdue');
  const totalFines = userRecords
    .filter(r => r.fineAmount > 0 && !r.finePaid)
    .reduce((sum, r) => sum + r.fineAmount, 0);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">
            Welcome, {user?.name.split(' ')[0]}!
          </h1>
          <p className="text-muted-foreground mt-1">
            Track your borrowed books and reading progress.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatsCard
            title="Books Borrowed"
            value={activeRecords.length}
            icon={BookCopy}
            variant="primary"
          />
          <StatsCard
            title="Overdue"
            value={overdueRecords.length}
            icon={AlertTriangle}
            variant={overdueRecords.length > 0 ? 'destructive' : 'default'}
          />
          <StatsCard
            title="Outstanding Fines"
            value={`$${totalFines.toFixed(2)}`}
            icon={DollarSign}
            variant={totalFines > 0 ? 'warning' : 'default'}
          />
        </div>

        {/* Current Issues */}
        <div>
          <h2 className="font-display text-xl font-semibold mb-4">Your Borrowed Books</h2>
          <IssueTable 
            records={activeRecords} 
            showUserColumn={false}
            onReturn={handleReturn}
          />
        </div>

        {/* Available Books */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-xl font-semibold">Available to Borrow</h2>
            <a href="/books" className="text-sm text-primary hover:underline">Browse All →</a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {books.filter(b => b.availableCopies > 0).slice(0, 4).map((book) => (
              <BookCard key={book.id} book={book} showActions={false} />
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
