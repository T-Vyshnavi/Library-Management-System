import { useAuth } from '@/context/AuthContext';
import { useLibrary } from '@/context/LibraryContext';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { IssueTable } from '@/components/issues/IssueTable';
import { toast } from 'sonner';

export default function MyBooks() {
  const { user } = useAuth();
  const { getUserIssueRecords, returnBook } = useLibrary();

  const userRecords = getUserIssueRecords(user?.id || '');
  const activeRecords = userRecords.filter(r => r.status !== 'returned');
  const historyRecords = userRecords.filter(r => r.status === 'returned');

  const handleReturn = (recordId: string) => {
    const fine = returnBook(recordId);
    if (fine > 0) {
      toast.warning(`Book returned. Fine: $${fine.toFixed(2)}`);
    } else {
      toast.success('Book returned successfully!');
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">My Books</h1>
          <p className="text-muted-foreground mt-1">
            View your borrowed books and return history.
          </p>
        </div>

        {/* Currently Borrowed */}
        <div>
          <h2 className="font-display text-xl font-semibold mb-4">Currently Borrowed</h2>
          <IssueTable 
            records={activeRecords}
            showUserColumn={false}
            onReturn={handleReturn}
          />
        </div>

        {/* History */}
        <div>
          <h2 className="font-display text-xl font-semibold mb-4">Return History</h2>
          <IssueTable 
            records={historyRecords}
            showUserColumn={false}
            showReturnButton={false}
          />
        </div>
      </div>
    </DashboardLayout>
  );
}
