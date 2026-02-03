import { Book } from '@/types/library';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { BookOpen, User, Calendar } from 'lucide-react';

interface BookCardProps {
  book: Book;
  onIssue?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  showActions?: boolean;
  isLibrarian?: boolean;
}

export function BookCard({ 
  book, 
  onIssue, 
  onEdit, 
  onDelete, 
  showActions = true,
  isLibrarian = false 
}: BookCardProps) {
  const isAvailable = book.availableCopies > 0;

  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 animate-scale-in">
      {/* Book Cover */}
      <div className="relative h-48 gradient-primary flex items-center justify-center overflow-hidden">
        <BookOpen className="h-16 w-16 text-primary-foreground/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <Badge 
          variant={isAvailable ? "default" : "destructive"}
          className="absolute top-3 right-3"
        >
          {isAvailable ? `${book.availableCopies} Available` : 'Not Available'}
        </Badge>
      </div>

      <CardContent className="pt-4">
        <Badge variant="outline" className="mb-2 text-xs">
          {book.category}
        </Badge>
        <h3 className="font-display text-lg font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
          {book.title}
        </h3>
        <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
          <User className="h-4 w-4" />
          <span className="line-clamp-1">{book.author}</span>
        </div>
        {book.publishedYear && (
          <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{book.publishedYear}</span>
          </div>
        )}
        <p className="text-xs text-muted-foreground mt-2">ISBN: {book.isbn}</p>
      </CardContent>

      {showActions && (
        <CardFooter className="pt-0 flex gap-2">
          {isLibrarian ? (
            <>
              <Button 
                variant="outline" 
                size="sm" 
                className="flex-1"
                onClick={onEdit}
              >
                Edit
              </Button>
              <Button 
                variant="destructive" 
                size="sm"
                onClick={onDelete}
              >
                Delete
              </Button>
            </>
          ) : (
            <Button 
              className="w-full gradient-gold text-secondary-foreground hover:opacity-90"
              disabled={!isAvailable}
              onClick={onIssue}
            >
              {isAvailable ? 'Request Book' : 'Unavailable'}
            </Button>
          )}
        </CardFooter>
      )}
    </Card>
  );
}
