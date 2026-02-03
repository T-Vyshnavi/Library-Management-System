import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useLibrary } from '@/context/LibraryContext';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { IssueTable } from '@/components/issues/IssueTable';
import { Input } from '@/components/ui/input';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, Filter } from 'lucide-react';
import { toast } from 'sonner';

export default function Issues() {
  const { user } = useAuth();
  const { issueRecords, returnBook } = useLibrary();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const handleReturn = (recordId: string) => {
    const fine = returnBook(recordId);
    if (fine > 0) {
      toast.warning(`Book returned. Fine: $${fine.toFixed(2)}`);
    } else {
      toast.success('Book returned successfully!');
    }
  };

  const filteredRecords = issueRecords.filter(record => {
    if (statusFilter !== 'all' && record.status !== statusFilter) return false;
    return true;
  });

  const isLibrarian = user?.role === 'admin' || user?.role === 'librarian';

  if (!isLibrarian) {
    return (
      <DashboardLayout>
        <div className="text-center py-16">
          <h1 className="font-display text-2xl font-bold text-muted-foreground">Access Denied</h1>
          <p className="text-muted-foreground mt-2">You don't have permission to view this page.</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">Issue Records</h1>
          <p className="text-muted-foreground mt-1">
            View and manage all book issue records.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by book or user..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="issued">Issued</SelectItem>
              <SelectItem value="returned">Returned</SelectItem>
              <SelectItem value="overdue">Overdue</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-info/10 border border-info/20">
            <p className="text-sm text-muted-foreground">Currently Issued</p>
            <p className="text-2xl font-display font-bold text-info">
              {issueRecords.filter(r => r.status === 'issued').length}
            </p>
          </div>
          <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20">
            <p className="text-sm text-muted-foreground">Overdue</p>
            <p className="text-2xl font-display font-bold text-destructive">
              {issueRecords.filter(r => r.status === 'overdue').length}
            </p>
          </div>
          <div className="p-4 rounded-lg bg-success/10 border border-success/20">
            <p className="text-sm text-muted-foreground">Returned</p>
            <p className="text-2xl font-display font-bold text-success">
              {issueRecords.filter(r => r.status === 'returned').length}
            </p>
          </div>
        </div>

        {/* Table */}
        <IssueTable 
          records={filteredRecords}
          onReturn={handleReturn}
        />
      </div>
    </DashboardLayout>
  );
}
