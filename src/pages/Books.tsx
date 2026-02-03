import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useLibrary } from '@/context/LibraryContext';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { BookCard } from '@/components/books/BookCard';
import { SearchFilter } from '@/components/books/SearchFilter';
import { Button } from '@/components/ui/button';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Plus, BookOpen } from 'lucide-react';
import { toast } from 'sonner';
import { Book } from '@/types/library';

const categories = ['Fiction', 'Non-Fiction', 'Computer Science', 'Science', 'History', 'Biography', 'Self-Help'];

export default function Books() {
  const { user } = useAuth();
  const { books, searchBooks, addBook, updateBook, deleteBook, issueBook } = useLibrary();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [isIssueDialogOpen, setIsIssueDialogOpen] = useState(false);
  const [selectedBookForIssue, setSelectedBookForIssue] = useState<Book | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    category: 'Fiction',
    description: '',
    quantity: 1,
    availableCopies: 1,
    publishedYear: new Date().getFullYear(),
    publisher: '',
  });

  const filteredBooks = searchBooks(searchQuery, selectedCategory);
  const isLibrarian = user?.role === 'admin' || user?.role === 'librarian';

  const uniqueCategories = [...new Set(books.map(b => b.category))];

  const resetForm = () => {
    setFormData({
      title: '',
      author: '',
      isbn: '',
      category: 'Fiction',
      description: '',
      quantity: 1,
      availableCopies: 1,
      publishedYear: new Date().getFullYear(),
      publisher: '',
    });
  };

  const handleAddBook = () => {
    if (!formData.title || !formData.author || !formData.isbn) {
      toast.error('Please fill in all required fields');
      return;
    }

    addBook(formData);
    toast.success('Book added successfully!');
    setIsAddDialogOpen(false);
    resetForm();
  };

  const handleEditBook = () => {
    if (!editingBook) return;

    updateBook(editingBook.id, formData);
    toast.success('Book updated successfully!');
    setEditingBook(null);
    resetForm();
  };

  const handleDeleteBook = (book: Book) => {
    if (confirm(`Are you sure you want to delete "${book.title}"?`)) {
      deleteBook(book.id);
      toast.success('Book deleted successfully!');
    }
  };

  const handleIssueBook = () => {
    if (!selectedBookForIssue || !user) return;

    const success = issueBook(selectedBookForIssue.id, user.id);
    if (success) {
      toast.success(`"${selectedBookForIssue.title}" has been issued to you!`);
      setIsIssueDialogOpen(false);
      setSelectedBookForIssue(null);
    } else {
      toast.error('Unable to issue book. No copies available.');
    }
  };

  const openEditDialog = (book: Book) => {
    setFormData({
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      category: book.category,
      description: book.description || '',
      quantity: book.quantity,
      availableCopies: book.availableCopies,
      publishedYear: book.publishedYear || new Date().getFullYear(),
      publisher: book.publisher || '',
    });
    setEditingBook(book);
  };

  const openIssueDialog = (book: Book) => {
    setSelectedBookForIssue(book);
    setIsIssueDialogOpen(true);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground">
              {isLibrarian ? 'Book Management' : 'Browse Books'}
            </h1>
            <p className="text-muted-foreground mt-1">
              {isLibrarian 
                ? 'Add, edit, and manage your library collection.'
                : 'Discover and borrow books from our collection.'}
            </p>
          </div>

          {isLibrarian && (
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gradient-gold text-secondary-foreground">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Book
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-lg">
                <DialogHeader>
                  <DialogTitle className="font-display">Add New Book</DialogTitle>
                  <DialogDescription>Add a new book to the library collection.</DialogDescription>
                </DialogHeader>
                <BookForm 
                  formData={formData} 
                  setFormData={setFormData} 
                  onSubmit={handleAddBook}
                  submitLabel="Add Book"
                />
              </DialogContent>
            </Dialog>
          )}
        </div>

        {/* Search and Filter */}
        <SearchFilter
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          categories={uniqueCategories}
          placeholder="Search by title, author, or ISBN..."
        />

        {/* Books Grid */}
        {filteredBooks.length === 0 ? (
          <div className="text-center py-16">
            <BookOpen className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
            <h3 className="font-display text-xl font-semibold text-muted-foreground">No books found</h3>
            <p className="text-muted-foreground mt-1">Try adjusting your search or filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                isLibrarian={isLibrarian}
                onEdit={() => openEditDialog(book)}
                onDelete={() => handleDeleteBook(book)}
                onIssue={() => openIssueDialog(book)}
              />
            ))}
          </div>
        )}

        {/* Edit Dialog */}
        <Dialog open={!!editingBook} onOpenChange={(open) => !open && setEditingBook(null)}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle className="font-display">Edit Book</DialogTitle>
              <DialogDescription>Update book information.</DialogDescription>
            </DialogHeader>
            <BookForm 
              formData={formData} 
              setFormData={setFormData} 
              onSubmit={handleEditBook}
              submitLabel="Save Changes"
            />
          </DialogContent>
        </Dialog>

        {/* Issue Dialog */}
        <Dialog open={isIssueDialogOpen} onOpenChange={setIsIssueDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="font-display">Confirm Book Request</DialogTitle>
              <DialogDescription>
                You are about to borrow "{selectedBookForIssue?.title}". 
                The book will be due in 14 days.
              </DialogDescription>
            </DialogHeader>
            <div className="flex gap-3 justify-end mt-4">
              <Button variant="outline" onClick={() => setIsIssueDialogOpen(false)}>
                Cancel
              </Button>
              <Button className="gradient-gold text-secondary-foreground" onClick={handleIssueBook}>
                Confirm Request
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}

// Book Form Component
interface BookFormProps {
  formData: {
    title: string;
    author: string;
    isbn: string;
    category: string;
    description: string;
    quantity: number;
    availableCopies: number;
    publishedYear: number;
    publisher: string;
  };
  setFormData: React.Dispatch<React.SetStateAction<BookFormProps['formData']>>;
  onSubmit: () => void;
  submitLabel: string;
}

function BookForm({ formData, setFormData, onSubmit, submitLabel }: BookFormProps) {
  return (
    <div className="space-y-4 mt-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2 space-y-2">
          <Label htmlFor="title">Title *</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            placeholder="Book title"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="author">Author *</Label>
          <Input
            id="author"
            value={formData.author}
            onChange={(e) => setFormData(prev => ({ ...prev, author: e.target.value }))}
            placeholder="Author name"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="isbn">ISBN *</Label>
          <Input
            id="isbn"
            value={formData.isbn}
            onChange={(e) => setFormData(prev => ({ ...prev, isbn: e.target.value }))}
            placeholder="978-0-00-000000-0"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Select 
            value={formData.category} 
            onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="year">Published Year</Label>
          <Input
            id="year"
            type="number"
            value={formData.publishedYear}
            onChange={(e) => setFormData(prev => ({ ...prev, publishedYear: parseInt(e.target.value) }))}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="quantity">Total Copies</Label>
          <Input
            id="quantity"
            type="number"
            min="1"
            value={formData.quantity}
            onChange={(e) => setFormData(prev => ({ ...prev, quantity: parseInt(e.target.value), availableCopies: parseInt(e.target.value) }))}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="publisher">Publisher</Label>
          <Input
            id="publisher"
            value={formData.publisher}
            onChange={(e) => setFormData(prev => ({ ...prev, publisher: e.target.value }))}
            placeholder="Publisher name"
          />
        </div>
        <div className="col-span-2 space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            placeholder="Brief description of the book"
            rows={3}
          />
        </div>
      </div>
      <Button 
        className="w-full gradient-gold text-secondary-foreground" 
        onClick={onSubmit}
      >
        {submitLabel}
      </Button>
    </div>
  );
}
