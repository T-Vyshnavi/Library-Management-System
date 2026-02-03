import { IssueRecord } from '@/types/library';
import { useLibrary } from '@/context/LibraryContext';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';

interface IssueTableProps {
  records: IssueRecord[];
  onReturn?: (recordId: string) => void;
  showUserColumn?: boolean;
  showReturnButton?: boolean;
}

const statusColors = {
  issued: 'bg-info text-info-foreground',
  returned: 'bg-success text-success-foreground',
  overdue: 'bg-destructive text-destructive-foreground',
};

export function IssueTable({ 
  records, 
  onReturn, 
  showUserColumn = true,
  showReturnButton = true 
}: IssueTableProps) {
  const { books, users } = useLibrary();

  return (
    <div className="rounded-lg border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead>Book</TableHead>
            {showUserColumn && <TableHead>User</TableHead>}
            <TableHead>Issue Date</TableHead>
            <TableHead>Due Date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Fine</TableHead>
            {showReturnButton && <TableHead>Action</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {records.length === 0 ? (
            <TableRow>
              <TableCell 
                colSpan={showUserColumn ? 7 : 6} 
                className="text-center py-8 text-muted-foreground"
              >
                No records found
              </TableCell>
            </TableRow>
          ) : (
            records.map((record) => {
              const book = books.find(b => b.id === record.bookId);
              const user = users.find(u => u.id === record.userId);

              return (
                <TableRow key={record.id} className="hover:bg-muted/30 transition-colors">
                  <TableCell>
                    <div>
                      <p className="font-medium">{book?.title || 'Unknown Book'}</p>
                      <p className="text-sm text-muted-foreground">{book?.author}</p>
                    </div>
                  </TableCell>
                  {showUserColumn && (
                    <TableCell>
                      <div>
                        <p className="font-medium">{user?.name || 'Unknown User'}</p>
                        <p className="text-sm text-muted-foreground">{user?.email}</p>
                      </div>
                    </TableCell>
                  )}
                  <TableCell>{format(new Date(record.issueDate), 'MMM dd, yyyy')}</TableCell>
                  <TableCell>{format(new Date(record.dueDate), 'MMM dd, yyyy')}</TableCell>
                  <TableCell>
                    <Badge className={statusColors[record.status]}>
                      {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {record.fineAmount > 0 ? (
                      <span className="text-destructive font-medium">
                        ${record.fineAmount.toFixed(2)}
                      </span>
                    ) : (
                      <span className="text-muted-foreground">-</span>
                    )}
                  </TableCell>
                  {showReturnButton && (
                    <TableCell>
                      {record.status !== 'returned' && (
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => onReturn?.(record.id)}
                        >
                          Return
                        </Button>
                      )}
                    </TableCell>
                  )}
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );
}
